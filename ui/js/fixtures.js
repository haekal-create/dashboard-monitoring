/* Seluruh identitas dan laporan di sini sintetis; tidak diambil dari data operasional. */
(() => {
  const groups = [
    ['MESIN', ['GENSET', 'MESIN LAS', 'MESIN KOMPRESOR', 'POMPA AIR', 'GERINDA', 'MESIN PENCACAH']],
    ['ALAT BERAT', ['EXCAVATOR', 'GRADER', 'VIBRO ROLLER', 'BULLDOZER', 'BACKHOE LOADER', 'CRAWLER']],
    ['ALAT ANGKUT', ['DUMP TRUCK', 'BAK BESI', 'BAK KAYU']],
    ['ALAT LANGSIR', ['BADANG', 'TRAKTOR', 'MINI TRAKTOR']],
    ['KENDARAAN OPERASIONAL', ['SINGLE CABIN', 'DOUBLE CABIN', 'SUV', 'MPV', 'MINI BUS', 'AMBULANCE']]
  ];
  const colors = ['#6D4C41', '#795548', '#5D4037', '#00796B', '#546E7A', '#596A37', '#527342', '#827717', '#9E6D25', '#8D6E63', '#607D8B', '#455A64', '#B46B26', '#A06840', '#935E4C', '#70583F', '#5B6742', '#6F7449', '#4F6E8A', '#536878', '#67648D', '#6C5B7B', '#89616B', '#9A4A54'];
  let n = 0;
  const details = groups.flatMap(([kind, names], group) => names.map((name, order) => ({ id: `D-${++n}`, name, kind, group, order, color: colors[n - 1] })));
  const regions = [{ id: 'DUMMY-R1', name: 'Regional Demo Barat' }, { id: 'DUMMY-R2', name: 'Regional Demo Timur' }];
  const estates = [{ id: 'DUMMY-K1', regionId: 'DUMMY-R1', name: 'Kebun Demo Palma 01' }, { id: 'DUMMY-K2', regionId: 'DUMMY-R1', name: 'Kebun Demo Palma 02' }, { id: 'DUMMY-K3', regionId: 'DUMMY-R2', name: 'Kebun Demo Lestari' }];
  const detailId = name => details.find(d => d.name === name).id;
  const assets = [
    ['A1', 'DUMMY-K1', 'GENSET', 'GNS-DEMO-01', '2026-01-01', null],
    ['A2', 'DUMMY-K1', 'GENSET', 'GNS-DEMO-02', '2026-01-01', '2026-10-27'],
    ['A3', 'DUMMY-K1', 'MESIN LAS', 'LAS-DEMO-01', '2026-01-01', null],
    ['A4', 'DUMMY-K1', 'EXCAVATOR', 'EXC-DEMO-01', '2026-01-01', null],
    ['A5', 'DUMMY-K1', 'DUMP TRUCK', 'DT-DEMO-01', '2026-01-01', null],
    ['A6', 'DUMMY-K1', 'MESIN PENCACAH', 'PCH-DEMO-01', '2026-10-01', null],
    ['A7', 'DUMMY-K1', 'AMBULANCE', 'AMB-DEMO-01', '2026-01-01', null],
    ['B1', 'DUMMY-K2', 'GENSET', 'GNS-DEMO-01', '2026-01-01', null]
  ].map(([id, estateId, name, type, start, end]) => ({ id, estateId, detailId: detailId(name), type, start, end }));
  function seed() {
    return Array.from({ length: 16 }, (_, i) => {
      const asset = assets[i === 15 ? 7 : i % 7];
      const detail = details.find(d => d.id === asset.detailId);
      const date = i === 14 ? '2026-09-30' : i < 7 ? '2026-10-26' : '2026-10-25';
      const condition = Domain.conditions[i % 4];
      const unit = detail.kind === 'KENDARAAN OPERASIONAL' || detail.kind === 'ALAT ANGKUT' ? 'KM' : 'JAM';
      return {
        ...Domain.blank(date), id: `DUMMY-LAP-${String(i + 1).padStart(3, '0')}`, version: 1,
        estateId: asset.estateId, estateName: i === 0 ? 'Kebun Demo Palma Lama' : estates.find(e => e.id === asset.estateId).name,
        detailId: detail.id, detailName: detail.name, kind: detail.kind, assetId: asset.id, type: asset.type,
        year: i % 2 ? '' : '2018', engine: i === 0 ? '000123' : '',
        meter: condition === 'Rusak Berat' ? '0,00' : '5,00', factor: '2,00', unit,
        liters: condition === 'Rusak Berat' ? 0 : 10, condition,
        operation: condition === 'Rusak Berat' ? 'TIDAK OPERASI' : i % 3 === 0 ? 'STANDBY' : 'OPERASI',
        status: i % 3 ? 'Selesai' : 'Progres', operator: i % 2 ? '' : 'Operator Demo',
        helper: i % 2 ? 'Helper Demo' : '', damage: condition === 'Baik' ? '' : 'Catatan kerusakan sintetis untuk pemeriksaan tampilan.',
        activity: condition === 'Rusak Berat' ? '' : 'Kegiatan contoh; bukan laporan operasional.',
        inputAt: `2026-10-${i < 10 ? '27' : '26'}T${String(8 + (i % 8)).padStart(2, '0')}:00:00+07:00`, updateAt: null
      };
    });
  }
  window.DummyFixtures = { today: '2026-10-27', regions, estates, details, assets, seed };
})();
