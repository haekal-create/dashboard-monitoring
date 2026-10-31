"""Build a traceable inventory; candidate links are not acceptance-test passes."""
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
HERE = Path(__file__).resolve().parent
PRD = ROOT / 'PRD_Dashboard_Monitoring_AlatBerat_v2_8.md'
CHECKLIST = ROOT / 'docs/CHECKLIST_PENGUJIAN.md'
ID = re.compile(r'^(BOOT|AUTH|SEC|FORM|TX|MASTER|VIEW|RESULT|EXPORT|AUDIT|CAP)-\d{2}$')
source = CHECKLIST.read_text().splitlines()
testfiles = [ROOT / 'uji-coba/tahap-5/tests/backend.test.cjs', HERE / 'domain-batas.test.cjs']
test_index = {}
for file in testfiles:
    for n, line in enumerate(file.read_text().splitlines(), 1):
        if not re.search(r"\btest\(", line):
            continue
        for match in re.finditer(r'\b(?:BOOT|AUTH|SEC|FORM|TX|MASTER|VIEW|RESULT|EXPORT|AUDIT|CAP)-\d{2}\b', line):
            test_index.setdefault(match.group(), []).append(f'{file.relative_to(ROOT)}:{n}')

ui_map = {
    'FORM-01':'T3-U03/U07/U17', 'FORM-02':'T3-D01/D02; domain-batas', 'FORM-03':'T3-U05; domain-batas',
    'FORM-04':'T3-D02; domain-batas', 'FORM-05':'T3-D04; domain-batas', 'FORM-06':'T3-D03; domain-batas',
    'FORM-07':'T3-D05; domain-batas', 'FORM-08':'T3-D03; domain-batas', 'FORM-09':'T3-U07/U08',
    'FORM-10':'T3-U05/U06/U17/U18', 'FORM-11':'T3-U10; T3-D08', 'FORM-12':'T3-D06',
    'VIEW-01':'T3-U03/U16', 'VIEW-02':'T3-U13/U17', 'VIEW-04':'T3-U09/U13', 'VIEW-05':'T3-U13; T3-D11',
    'RESULT-05':'T3-U15', 'RESULT-06':'T3-U18', 'TX-03':'T3-D06/D07', 'TX-05':'T3-U11; T3-D08',
    'TX-06':'T3-U12', 'TX-07':'T3-D09', 'SEC-01':'T3-D10', 'SEC-07':'T3-U10'
}
fail_map = {
    'AUDIT-01':'F-02: target Kebun reset kosong; UI filter Log belum tersedia.',
    'AUDIT-03':'F-01–F-04: hasil, target, aktor Logout capability, dan detail koreksi aset tidak memenuhi PRD.'
}
section_candidates = {
    '3':['VIEW-01','SEC-01','FORM-02','TX-01','AUDIT-03'],
    '7.1':['VIEW-01'], '7.5':['MASTER-05','MASTER-07'], '7.5.1':['FORM-01','FORM-02','FORM-05','MASTER-09'],
    '8.1':['VIEW-11','VIEW-12','VIEW-13'], '8.3':['VIEW-11','VIEW-12','VIEW-01'],
    '8.7':['VIEW-11','VIEW-12','VIEW-13','RESULT-03','EXPORT-05','EXPORT-06'],
    '10.4.1':['MASTER-01','MASTER-02','AUTH-05'], '10.4.3':['MASTER-02','SEC-03','AUDIT-05'],
    '10.4.4':['MASTER-01','AUTH-03','AUTH-04'], '11.4':['AUDIT-01','AUDIT-02','AUDIT-03','AUDIT-04','AUDIT-05'],
    '12.1':['AUTH-03','SEC-03'], '12.4':['AUTH-03','AUTH-05','AUDIT-05'],
    '15':['SEC-01','FORM-02','TX-01','VIEW-01','AUDIT-03'],
    '16':['CAP-06'], '17':['CAP-06']
}
appendix_candidates = {
    1:['FORM-02'],2:['FORM-05'],7:['CAP-05'],9:['CAP-05'],11:['FORM-05','MASTER-09'],
    12:['FORM-02','MASTER-07'],13:['FORM-02','FORM-03'],14:['FORM-06'],16:['FORM-11','VIEW-04'],
    25:['SEC-02','VIEW-01'],30:['MASTER-08','MASTER-10'],32:['FORM-12','MASTER-09'],35:['VIEW-01','CAP-05'],
    41:['VIEW-07','VIEW-08'],42:['EXPORT-03','EXPORT-04'],43:['MASTER-10','MASTER-12'],
    44:['MASTER-01','MASTER-10'],48:['VIEW-11','VIEW-12'],51:['VIEW-01'],52:['VIEW-01','EXPORT-01'],
    55:['MASTER-02','MASTER-03','MASTER-04'],56:['AUTH-05','AUTH-14'],57:['AUTH-03','AUTH-04'],
    79:['AUTH-03','AUTH-04'],80:['VIEW-01','RESULT-05'],82:['FORM-08','VIEW-05'],85:['FORM-04'],
    89:['FORM-02','FORM-03','VIEW-13'],90:['FORM-07','MASTER-05'],91:['BOOT-01'],92:['CAP-01','CAP-02'],
    93:['TX-01','TX-02','TX-07'],94:['RESULT-01','RESULT-03','RESULT-04'],95:['BOOT-01','BOOT-02','BOOT-05'],
    98:['MASTER-06','MASTER-07','VIEW-01','VIEW-12']
}
cases = []
for n, line in enumerate(source, 1):
    if not line.startswith('| '):
        continue
    cols = [c.strip() for c in line.strip().strip('|').split('|')]
    if len(cols) < 5 or not ID.fullmatch(cols[0]):
        continue
    case, refs, step, expected, _ = cols[:5]
    refs_num = re.findall(r'(?<!\d)(?:1[0-7]|[2-9])(?:\.\d+){0,3}(?!\d)', refs)
    evidence = test_index.get(case, [])
    if case in ui_map:
        evidence = evidence + ['UI dummy: ' + ui_map[case]]
    cases.append({'id':case, 'line':n, 'prd':refs, 'references':refs_num, 'steps':step, 'expected':expected,
                  'status':'Gagal' if case in fail_map else 'Belum diuji',
                  'actual':fail_map.get(case, 'Belum ada bukti penerimaan seluruh variasi; lihat bukti parsial.'),
                  'partial_evidence':evidence})
assert len(cases) == 120 and len({c['id'] for c in cases}) == 120

def in_scope(sec):
    if sec == 'A':
        return True
    top = int(sec.split('.')[0])
    return top == 3 or 5 <= top <= 17

def stage(sec):
    if sec == 'A': return 'Rujuk topik PRD/CP-1; UI dummy dan fondasi saja.'
    p = tuple(int(i) for i in sec.split('.'))
    top = p[0]
    if top == 3 or top in (15,16,17): return 'Ringkasan/arahan/status dokumen; telusuri butir detail.'
    if top in (8,9): return 'Halaman/keluaran aplikasi belum dibangun (Tahap 7–8).'
    if top == 7:
        if len(p)>1 and p[1]==6: return 'Dashboard/Monitoring Admin-Viewer belum dibangun (Tahap 7).'
        return 'UI User dummy; backend laporan belum dibangun (Tahap 6).'
    if top == 10: return 'API Master sebagian tersedia; UI pengelolaan belum dibangun.'
    if top == 11: return 'Pencatatan audit fondasi ada; halaman Log belum dibangun.'
    if top == 12: return 'API akses/password tersedia; UI Pengaturan belum dibangun.'
    if top == 6: return 'UI User dummy; sesi server belum terhubung UI.'
    if top == 5: return 'Guard fondasi sebagian tersedia; alur laporan dan halaman belum lengkap.'
    return 'Fondasi/eksperimen parsial; penerimaan aplikasi menyeluruh belum dibuktikan.'

entries, sec, heading, in_code = [], None, '', False
for n, line in enumerate(PRD.read_text().splitlines(), 1):
    m = re.match(r'^#{2,4}\s+(\d+(?:\.\d+)*)\.?\s+', line)
    if line.startswith('## Lampiran B'):
        break
    if line.startswith('## Lampiran A'):
        sec, heading = 'A', line.lstrip('# ').strip()
    elif m:
        sec, heading = m.group(1), line.lstrip('# ').strip()
    if not sec or not in_scope(sec) or not line.strip():
        continue
    if line.startswith('```'):
        in_code = not in_code
        continue
    if in_code or line.startswith('#') or re.match(r'^\s*[| -]*:?-{3,}', line):
        continue
    text = line.strip()
    is_appendix = bool(re.match(r'^\|\s*A\d+\s*\|', text))
    if sec == 'A' and text.startswith('|') and not is_appendix:
        continue
    direct = [sec] if sec != 'A' else []
    direct += re.findall(r'(?<!\d)(?:1[0-7]|[5-9])(?:\.\d+){1,3}(?!\d)', text)
    candidates = []
    for c in cases:
        if any(a == b or a.startswith(b + '.') or b.startswith(a + '.') for a in direct for b in c['references']):
            candidates.append(c['id'])
    method = 'Rujukan bagian PRD; perlu telaah variasi.'
    if not candidates and sec in section_candidates:
        candidates = section_candidates[sec]
        method = 'Pemetaan tingkat topik; perlu telaah variasi.'
    a = re.match(r'^\|\s*A(\d+)\s*\|', text)
    if not candidates and a and int(a.group(1)) in appendix_candidates:
        candidates = appendix_candidates[int(a.group(1))]
        method = 'Pemetaan koreksi mockup ke skenario topik; perlu telaah variasi.'
    failed = []
    if 'Catat audit koreksi master dengan ID aset' in text: failed.append('F-04')
    if 'Setiap log minimal menyimpan Tanggal, Jam, Aktor' in text: failed.extend(['F-03','F-04'])
    if 'Kebun sasaran tidak sama dengan Kebun aktor' in text: failed.append('F-02')
    if '**Ditolak** untuk pelanggaran validasi/otorisasi' in text: failed.append('F-01')
    entries.append({'id':f'REQ-{len(entries)+1:04d}', 'line':n, 'section':sec, 'heading':heading,
                    'text':text, 'status':'Gagal' if failed else 'Belum diuji', 'findings':failed, 'implementation':stage(sec),
                    'cp_candidates':candidates,
                    'coverage_note':method if candidates else 'Konteks atau teks tanpa kandidat; perlu penelusuran manual.'})

appendix = [e for e in entries if re.match(r'^\|\s*A\d+\s*\|', e['text'])]
assert len(appendix) == 98, f'Expected 98 appendix corrections, got {len(appendix)}'
out = {'metadata':{'prd':str(PRD.relative_to(ROOT)), 'checklist':str(CHECKLIST.relative_to(ROOT)),
        'caution':'Inventaris per baris, termasuk konteks dan contoh; bukan klaim pengujian setiap variasi. Kandidat CP perlu telaah manusia.',
        'entries':len(entries), 'appendix_corrections':len(appendix), 'cp_cases':len(cases),
        'case_status_counts':dict(Counter(c['status'] for c in cases))}, 'requirements':entries, 'cp1':cases}
(HERE / 'matriks-persyaratan.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
lines = ['# Matriks CP-1 — audit lokal PRD v2.8', '',
         'Status adalah penerimaan aplikasi penuh, bukan kelulusan simulasi. Gagal menandakan sedikitnya satu variasi gagal; variasi lain tetap perlu diuji.', '',
         f'Inventaris rinci: {len(entries)} baris PRD, termasuk 98 koreksi Lampiran A, tersedia pada matriks-persyaratan.json dengan nomor baris dan kandidat CP.', '',
         '| ID | PRD | Status | Bukti / hasil aktual |', '|---|---|---|---|']
for c in cases:
    evidence = '; '.join(c['partial_evidence']) if c['partial_evidence'] else 'Belum ada bukti yang dapat dipetakan otomatis.'
    lines.append('| ' + ' | '.join([c['id'], c['prd'], c['status'], c['actual'] + ' ' + evidence]) + ' |')
(HERE / 'MATRIKS_CP1.md').write_text('\n'.join(lines)+'\n')
print(json.dumps(out['metadata'],ensure_ascii=False))
