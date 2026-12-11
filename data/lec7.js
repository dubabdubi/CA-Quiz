// Lec7. Memory System
const HM = ['h', 'hit'], MS = ['m', 'miss'];

(window.QUIZ = window.QUIZ || []).push({
  id: 'l7',
  title: 'Lec7 Memory',

  concept: [
    { id: 'l7c1', t: 'multi', src: 'p9–p12', q: '1비트를 저장하는 cell 구성은? (예: 6T, 1T1C)',
      f: [{ l: 'SRAM', a: ['6T', '6', '6 transistor'] }, { l: 'DRAM', a: ['1T1C', '1t 1c'] }, { l: 'Flash', a: ['1FGT', '1 floating-gate transistor', 'floating gate', 'floating-gate transistor'] }],
      e: 'SRAM: 6T (cross-coupled inverter 2개 + pass transistor 2개), DRAM: 1T1C (pass transistor + capacitor), Flash: floating-gate transistor 1개.' },
    { id: 'l7c2', t: 'multi', src: 'p5, p21', q: '각 계층에 주로 쓰는 memory 기술은? (SRAM / DRAM / Flash)',
      f: [{ l: 'cache', a: ['SRAM'] }, { l: 'main memory', a: ['DRAM'] }, { l: 'storage', a: ['Flash', 'NVRAM', 'NAND flash'] }] },
    { id: 'l7c3', t: 'ox', src: 'p9, p11', q: 'DRAM 은 read 해도 cell 의 값이 그대로 남으므로 다시 쓸 필요가 없고, refresh 도 write 할 때만 필요하다.', a: 'X',
      e: 'DRAM 은 bitline 과의 charge sharing 으로 읽어서 값이 사라짐(destructive read) → sense amp 로 증폭한 값을 다시 써야 한다. 또 capacitor 전하가 새므로(leakage) 주기적으로 refresh 해야 한다.' },
    { id: 'l7c4', t: 'ox', src: 'p17–p18', q: 'SDRAM 과 DDR 은 주로 DRAM 의 latency 를 크게 줄여서 성능을 높였다.', a: 'X',
      e: 'SDRAM 은 clock 동기화(handshaking 제거)와 burst mode 로 bandwidth 를 높였다. Latency 는 1996→2016 에 2배도 개선되지 않았고 bandwidth 는 32배 늘었다. DDR 은 rising/falling edge 양쪽에서 data 전송.' },
    { id: 'l7c5', t: 'ox', src: 'p20, p25', q: 'Cache 는 memory 의 bandwidth 를 높이기 위한 장치이다.', a: 'X',
      e: 'Cache 는 memory 의 (평균) latency 를 줄이는 역할이다. bandwidth 가 아니다.' },
    { id: 'l7c6', t: 'multi', src: 'p23', q: '어떤 locality 인가요? (temporal / spatial)',
      f: [{ l: '같은 loop 명령어를 매 iteration fetch', a: ['temporal'] }, { l: '배열을 원소 순서대로 순회', a: ['spatial'] }, { l: '같은 procedure 를 여러 번 호출', a: ['temporal'] }, { l: '명령어의 순차 실행', a: ['spatial'] }] },
    { id: 'l7c7', t: 'multi', src: 'p31–p36', q: '8 blocks, 1 word/block, direct mapped cache (처음엔 비어 있음). word address 순서대로 hit / miss 를 쓰세요.',
      f: [{ l: '22', a: MS }, { l: '26', a: MS }, { l: '22', a: HM }, { l: '26', a: HM }, { l: '16', a: MS }, { l: '3', a: MS }, { l: '16', a: HM }, { l: '18', a: MS }],
      e: 'index = 주소 mod 8 (하위 3비트). 22=10|110, 26=11|010, 16=10|000, 3=00|011, 18=10|010 → 18 은 index 010 에서 tag 11(26)을 내쫓음.' },
    { id: 'l7c8', t: 'multi', src: 'p30, p65', q: '16KB direct-mapped cache, block 16 bytes, 32-bit byte address 의 비트 나누기',
      f: [{ l: 'Tag', a: ['18'] }, { l: 'Index', a: ['10'] }, { l: 'Offset', a: ['4'] }],
      e: 'block 수 = 16KB / 16B = 1024 → index 10비트, offset log2(16) = 4, tag = 32 − 10 − 4 = 18.' },
    { id: 'l7c9', t: 'multi', src: 'p43, p46', q: '32KB, 4-way set associative, block 64 bytes, 32-bit byte address 의 비트 나누기',
      f: [{ l: 'Tag', a: ['19'] }, { l: 'Index', a: ['7'] }, { l: 'Offset', a: ['6'] }],
      e: 'block 수 = 32KB / 64B = 512, set 수 = 512 / 4 = 128 → index 7, offset 6, tag = 32 − 7 − 6 = 19. (set index 는 set 의 개수로 나눈 나머지)' },
    { id: 'l7c10', t: 'multi', src: 'p48–p50', q: '4-block cache 에 block address 0, 4, 0, 2, 4, 2 순서로 접근. miss 횟수는? (set associative 는 LRU)',
      f: [{ l: 'Direct mapped', a: ['5'] }, { l: '2-way set assoc.', a: ['4'] }, { l: 'Fully assoc.', a: ['3'] }],
      e: 'DM: index 0,0,0,2,0,2 → M M M M M H = 5. 2-way(set 2개, 모두 set0): M M H M(4 쫓아냄) M(LRU 인 0 쫓아냄) H = 4. FA: M M H M H H = 3 (conflict miss 없음).' },
    { id: 'l7c11', t: 'multi', src: 'p53', q: '4-way set 의 LRU counter 가 way0~3 = 0, 2, 3, 1 일 때 way1 에 hit 했습니다. 접근 후 counter 값은?',
      f: [{ l: 'way0', a: ['1'] }, { l: 'way1', a: ['0'] }, { l: 'way2', a: ['3'] }, { l: 'way3', a: ['2'] }],
      e: '접근한 way 는 0(MRU). 원래 값(2)보다 작았던 counter(way0: 0, way3: 1)만 +1, 나머지(way2: 3)는 그대로. 다음 miss 면 counter 가 최대(3)인 way2 가 victim.' },
    { id: 'l7c12', t: 'short', src: 'p52', q: '8-way set associative cache 에서 LRU 순서를 저장하려면 set 당 몇 비트가 필요한가요?', a: ['24', '24bit', '24비트'],
      e: 'block 당 log2 8 = 3비트 × 8 = 24 (n log2 n). 그래서 4-way 를 넘으면 너무 어렵고 random 을 쓴다.' },
    { id: 'l7c13', t: 'multi', src: 'p57, p61', q: 'AMAT 계산 (단위: cycle)',
      f: [{ l: 'hit 1, miss rate 4%, penalty 50', a: ['3'] }, { l: 'L1 hit 1, L1 miss 5%, L2 hit 10, L2 local miss 20%, mem 100', a: ['2.5'] }],
      e: '1 + 0.04 × 50 = 3 / 1 + 0.05 × (10 + 0.2 × 100) = 1 + 0.05 × 30 = 2.5. hit time 에 hit rate 를 곱하지 않는 이유: miss 여도 확인하는 데 hit time 이 들기 때문.' },
    { id: 'l7c14', t: 'multi', src: 'p55', q: '3C 분류: 설명에 맞는 miss 는? (compulsory / capacity / conflict)',
      f: [{ l: 'cache 가 무한히 커도 생김', a: ['compulsory', 'cold'] }, { l: '같은 크기의 fully associative 에서도 생김', a: ['capacity'] }, { l: 'fully associative 면 피할 수 있음', a: ['conflict'] }] },
    { id: 'l7c15', t: 'multi', src: 'p56, p58', q: '다음을 키우면 주로 줄어드는 miss 는?',
      f: [{ l: 'block size', a: ['compulsory', 'cold'] }, { l: 'associativity', a: ['conflict'] }, { l: 'cache size', a: ['capacity'] }],
      e: 'block size ↑: spatial locality 로 compulsory ↓ (단 고정 크기 cache 에서 너무 키우면 conflict/capacity ↑). associativity ↑: conflict ↓. capacity ↑: capacity ↓ (conflict 도 ↓).' },
    { id: 'l7c16', t: 'multi', src: 'p40–p41', q: '보통 함께 쓰는 write miss policy 는? (write allocate / no write allocate)',
      f: [{ l: 'Write-back', a: ['write allocate', 'writeallocate', 'allocate', 'WA'] }, { l: 'Write-through', a: ['no write allocate', 'nowriteallocate', 'no-write-allocate', 'NWA'] }] },
    { id: 'l7c17', t: 'ox', src: 'p40', q: 'Write-through cache 는 valid bit 와 dirty bit 가 모두 필요하다.', a: 'X',
      e: 'Write-through 는 memory 가 항상 최신이므로 valid bit 만 필요. Write-back 은 replace 때 memory 에 써야 하는지 알기 위해 dirty bit 도 필요.' },
    { id: 'l7c18', t: 'multi', src: 'p69', q: '32-bit virtual address, page 4KB 일 때',
      f: [{ l: 'page offset 비트', a: ['12'] }, { l: 'VPN 비트', a: ['20'] }] },
    { id: 'l7c19', t: 'short', src: 'p80', q: 'Page 4KB 인 시스템에서 page offset 만으로 index 하는 64KB VIPT cache 를 만들려면 최소 몇-way 가 필요한가요?', a: ['16', '16way', '16-way'],
      e: 'cache size = page size × assoc → 64KB / 4KB = 16-way. (강의 예: 32KB → 8-way)' },
    { id: 'l7c20', t: 'multi', src: 'p74', q: 'TLB 의 구성으로 많이 쓰는 것은?',
      f: [{ l: 'placement', a: ['fully associative', 'fully', 'FA'] }, { l: 'replacement', a: ['random'] }, { l: 'write policy', a: ['write-back', 'writeback', 'WB'] }],
      e: 'size 가 작고 miss penalty 가 커서 fully associative, fully assoc 에 LRU 는 비싸서 random, miss rate 가 낮아서 write-back.' },
    { id: 'l7c21', t: 'mc', src: 'p79–p81', q: 'TLB 와 cache 접근 시간(t_access)이 max(t_TLB, t_cache) 가 되는 구조는?',
      o: ['PIPT (physically indexed, physically tagged)', 'VIPT (virtually indexed, physically tagged)', 'TLB 를 쓰지 않는 구조', 'Multilevel inclusion cache'], a: 1,
      e: 'PIPT 는 TLB → cache 순서라 t_TLB + t_cache. VIPT 는 TLB access 와 cache set access 를 병렬로 하고 마지막에 physical tag 를 비교.' },
    { id: 'l7c22', t: 'multi', src: 'p76', q: '누가 처리하나요? (HW / OS)',
      f: [{ l: 'TLB miss (page 는 memory 에 있음)', a: ['HW', 'hardware', 'CPU', 'PTW', 'page table walker'] }, { l: 'Page fault', a: ['OS', 'operating system'] }],
      e: 'TLB miss: CPU HW(page table walker)가 PTE 를 memory 에서 가져와 TLB refill. Page fault: PTW 가 invalid PTE 를 만나면 OS 가 page 를 가져오고 page table 갱신.' },
    { id: 'l7c23', t: 'ox', src: 'p63', q: 'Multilevel inclusion 에서는 L2 에서 replace 되거나 invalidate 된 block 을 L1 에도 반영(invalidate)해야 한다.', a: 'O',
      e: 'L1 data 는 항상 L2 에 있어야 하므로 L2 의 replacement/invalidation 은 L1 으로 전파된다.' },
  ],

  circuit: [
    {
      id: 'l7d1', src: 'p4',
      q: 'CMOS 로 INV, NAND, NOR 를 transistor 수준으로 그리세요. (pMOS / nMOS 위치와 직렬·병렬 연결)',
      svg: { w: 720, h: 335, s: [
        ['vdd', 92, 62], ['l', [92, 62, 92, 84]], ['p', 80, 110], ['n', 80, 190],
        ['l', [92, 136, 92, 164]], ['d', 92, 150], ['l', [92, 150, 130, 150]], ['t', 136, 154, 'Y', 's'],
        ['l', [92, 216, 92, 226]], ['gnd', 92, 226],
        ['l', [50, 110, 58, 110]], ['l', [50, 190, 58, 190]], ['l', [50, 110, 50, 190]], ['d', 50, 150], ['l', [30, 150, 50, 150]], ['t', 26, 154, 'A', 'e'],
        ['t', 80, 320, 'INV'],
        ['vdd', 307, 62], ['l', [307, 62, 307, 70]], ['d', 307, 70], ['l', [272, 84, 272, 70, 342, 70, 342, 84]],
        ['p', 260, 110], ['p', 330, 110],
        ['l', [272, 136, 272, 150, 342, 150]], ['l', [342, 136, 342, 164]], ['d', 342, 150], ['l', [342, 150, 390, 150]], ['t', 396, 154, 'Y', 's'],
        ['n', 330, 190], ['l', [342, 216, 342, 242]], ['n', 330, 268], ['gnd', 342, 294],
        ['l', [210, 190, 308, 190]], ['d', 225, 190], ['l', [225, 190, 225, 110, 238, 110]], ['t', 206, 194, 'A', 'e'],
        ['l', [210, 268, 308, 268]], ['d', 295, 268], ['l', [295, 268, 295, 110, 308, 110]], ['t', 206, 272, 'B', 'e'],
        ['t', 300, 320, 'NAND'],
        ['vdd', 572, 58], ['l', [572, 58, 572, 74]], ['p', 560, 100], ['p', 560, 152],
        ['l', [572, 178, 572, 214]], ['d', 572, 196], ['l', [572, 196, 642, 196, 642, 214]], ['d', 642, 196], ['l', [642, 196, 690, 196]], ['t', 696, 200, 'Y', 's'],
        ['n', 560, 240], ['n', 630, 240],
        ['l', [572, 266, 572, 280, 642, 280, 642, 266]], ['d', 607, 280], ['gnd', 607, 280],
        ['l', [478, 100, 538, 100]], ['d', 500, 100], ['l', [500, 100, 500, 240, 538, 240]], ['t', 474, 104, 'A', 'e'],
        ['l', [478, 152, 538, 152]], ['d', 520, 152], ['l', [520, 152, 520, 300, 600, 300, 600, 240, 608, 240]], ['t', 474, 156, 'B', 'e'],
        ['t', 590, 320, 'NOR'],
      ] },
      chk: [
        'pMOS 는 VDD 쪽(pull-up), nMOS 는 GND 쪽(pull-down)',
        'INV: pMOS 1개 + nMOS 1개 직렬, 게이트를 A 로 묶음',
        'NAND: <b>pMOS 병렬, nMOS 직렬</b>',
        'NOR: <b>pMOS 직렬, nMOS 병렬</b>',
        '이유: MOSFET 하나는 strong 0, strong 1 을 둘 다 못 만듦 (nMOS 는 weak 1, pMOS 는 weak 0) → 둘을 함께 쓰는 CMOS',
      ],
    },
    {
      id: 'l7d2', src: 'p10–p11',
      q: 'SRAM bit cell (6T) 과 DRAM bit cell (1T1C) 을 그리세요. (wordline, bitline 표시)',
      svg: { w: 720, h: 270, s: [
        ['l', [40, 50, 400, 50]], ['t', 44, 42, 'wordline', 's', 'sm'],
        ['l', [70, 30, 70, 230]], ['t', 70, 250, 'bit'], ['l', [370, 30, 370, 230]], ['t', 370, 250, 'bit (반전)'],
        ['inv', 190, 120, 1], ['inv', 190, 180, -1],
        ['l', [222, 120, 274, 120]], ['d', 240, 120], ['l', [240, 120, 240, 180, 222, 180]],
        ['l', [190, 180, 156, 180]], ['d', 170, 180], ['l', [170, 180, 170, 120, 190, 120]],
        ['n', 300, 108, 90], ['l', [326, 120, 370, 120]], ['d', 370, 120], ['l', [300, 86, 300, 50]], ['d', 300, 50],
        ['n', 130, 168, 90], ['l', [104, 180, 70, 180]], ['d', 70, 180], ['l', [130, 146, 130, 50]], ['d', 130, 50],
        ['t', 220, 222, '6T SRAM: cross-coupled inverter + pass tr. 2개', 'm', 'sm'],
        ['l', [460, 50, 700, 50]], ['t', 690, 42, 'wordline', 'e', 'sm'],
        ['l', [500, 30, 500, 230]], ['t', 500, 250, 'bitline'],
        ['n', 560, 108, 90], ['l', [500, 120, 534, 120]], ['d', 500, 120], ['l', [560, 86, 560, 50]], ['d', 560, 50],
        ['l', [586, 120, 620, 120, 620, 150]], ['cap', 620, 150], ['l', [620, 160, 620, 185]], ['gnd', 620, 185],
        ['t', 642, 159, 'capacitor', 's', 'sm'], ['t', 580, 222, '1T1C DRAM', 'm', 'sm'],
      ] },
      chk: [
        'SRAM: <b>inverter 2개를 서로 교차 연결</b> (cross-coupled) 해서 bit 저장',
        'SRAM: 양쪽 node 가 <b>pass transistor</b> 를 통해 bit, bit̄ 에 연결, 두 pass tr. 의 gate = wordline',
        'DRAM: pass transistor 1개 (gate = wordline) 가 bitline 과 <b>capacitor</b> 사이를 연결',
        'DRAM: bit = capacitor 의 전하 → leakage 때문에 refresh 필요, 읽으면 값이 사라져 다시 써야 함',
      ],
    },
    {
      id: 'l7d3', src: 'p46',
      q: '4-way set associative cache 의 구조를 그리세요. (address 나누기, set 선택, tag 비교기, way 선택 mux, hit)',
      svg: { w: 740, h: 425, s: [
        ['t', 222, 32, 'Address', 'e'], ['b', 230, 14, 130, 28, 'Tag'], ['b', 360, 14, 90, 28, 'Index'], ['b', 450, 14, 70, 28, 'Offset'],
        ['l', [405, 42, 405, 62, 18, 62, 18, 161, 30, 161], 1], ['t', 410, 58, 'set 선택', 's', 'sm'],
        ...[0, 1, 2, 3].flatMap(i => {
          const x = 30 + i * 175;
          return [
            ['b', x, 80, 160, 170], ['b', x, 150, 160, 22, '', 1],
            ['l', [x + 20, 80, x + 20, 250]], ['l', [x + 80, 80, x + 80, 250]],
            ['t', x + 10, 96, 'V', 'm', 'sm'], ['t', x + 50, 96, 'Tag', 'm', 'sm'], ['t', x + 120, 96, 'Block Data', 'm', 'sm'],
            ['t', x + 80, 268, `way ${i}`, 'm', 'sm'],
            ['l', [x + 50, 172, x + 50, 286], 1], ['c', x + 50, 300, 14, '='],
            ['l', [x + 50, 330, x + 50, 314], 1],
            ['l', [x + 64, 300, x + 76, 300]], ['t', x + 78, 304, `hit${i}`, 's', 'sm'],
            ['l', [x + 120, 172, x + 120, 360], 1],
          ];
        }),
        ['l', [250, 42, 250, 52, 10, 52, 10, 330, 605, 330]],
        ['b', 90, 360, 610, 28, '4:1 MUX  (select = hit0 ~ hit3)'],
        ['l', [380, 388, 380, 414], 1], ['t', 388, 414, 'Data', 's'],
        ['t', 730, 414, 'Hit = hit0 + hit1 + hit2 + hit3  (hit_i = match_i · V_i)', 'e', 'sm'],
      ] },
      chk: [
        'Address = <b>Tag | Index | Offset</b>, Index 로 <b>set</b> 을 선택',
        'set 안의 n(=4)개 block 의 tag 를 <b>병렬로 비교</b> → 비교기 n 개',
        '각 way 의 hit = (tag 일치) AND (Valid)',
        'hit 신호로 <b>4:1 mux</b> 에서 data 선택, Hit = 모든 way hit 의 OR',
        'set index = block address mod (set 수)',
      ],
    },
    {
      id: 'l7d4', src: 'p30, p65',
      q: '16KB direct-mapped, write-back cache (block 16B = 4 words, 32-bit address) 의 구조를 그리세요. (address 비트 수, V/D/Tag/Data, hit 회로, word 선택)',
      svg: { w: 740, h: 390, s: [
        ['b', 200, 14, 180, 28, 'Tag (18)'], ['b', 380, 14, 120, 28, 'Index (10)'], ['b', 500, 14, 80, 28, 'Offset (4)'],
        ['t', 290, 10, '31 – 14', 'm', 'sm'], ['t', 440, 10, '13 – 4', 'm', 'sm'], ['t', 540, 10, '3 – 0', 'm', 'sm'],
        ['b', 150, 80, 440, 200], ['b', 150, 170, 440, 22, '', 1],
        ['l', [170, 80, 170, 280]], ['l', [190, 80, 190, 280]], ['l', [290, 80, 290, 280]], ['l', [365, 80, 365, 280]], ['l', [440, 80, 440, 280]], ['l', [515, 80, 515, 280]],
        ['t', 160, 96, 'V', 'm', 'sm'], ['t', 180, 96, 'D', 'm', 'sm'], ['t', 240, 96, 'Tag', 'm', 'sm'],
        ['t', 327, 96, 'Word 0', 'm', 'sm'], ['t', 402, 96, 'Word 1', 'm', 'sm'], ['t', 477, 96, 'Word 2', 'm', 'sm'], ['t', 552, 96, 'Word 3', 'm', 'sm'],
        ['t', 600, 185, '1024 entries', 's', 'sm'],
        ['l', [440, 42, 440, 60, 120, 60, 120, 181, 150, 181], 1],
        ['l', [210, 192, 210, 286], 1], ['c', 210, 300, 14, '='],
        ['l', [200, 28, 100, 28, 100, 300, 196, 300], 1],
        ['l', [224, 300, 236, 300, 236, 333, 250, 333]], ['l', [160, 192, 160, 348, 250, 348]],
        ['g', 'and', 250, 325, 30], ['l', [285, 340, 292, 340, 292, 368], 1], ['t', 298, 372, 'Hit', 's'],
        ['b', 330, 300, 270, 26, '4:1 MUX  (sel = Offset[3:2])'],
        ['l', [337, 192, 337, 300], 1], ['l', [402, 192, 402, 300], 1], ['l', [477, 192, 477, 300], 1], ['l', [552, 192, 552, 300], 1],
        ['l', [465, 326, 465, 356], 1], ['t', 473, 356, 'Data (32b)', 's'],
      ] },
      chk: [
        'block 수 1024 → <b>Index 10비트</b>, block 16B → <b>Offset 4비트</b>, <b>Tag 18비트</b>',
        'entry 마다 <b>V, D(dirty)</b>, Tag, 4 words',
        'Index 로 entry 선택 → 저장된 tag 와 주소 tag <b>비교기 1개</b> (direct mapped)',
        'Hit = (tag 일치) AND V',
        'Offset 상위 2비트[3:2] 로 4 word 중 하나 선택',
      ],
    },
    {
      id: 'l7d5', src: 'p67',
      q: 'Blocking, write-back, write-allocate cache 의 cache controller FSM 을 그리세요. (state 와 전이 조건, 각 state 의 동작)',
      svg: { w: 700, h: 390, s: [
        ['c', 140, 90, 52, 'Idle'], ['c', 500, 90, 52, 'Compare Tag'], ['c', 500, 290, 52, 'Write-Back'], ['c', 140, 290, 52, 'Allocate'],
        ['l', [192, 80, 448, 80], 1], ['t', 320, 72, 'Valid CPU request', 'm', 'sm'],
        ['l', [448, 102, 192, 102], 1], ['t', 320, 118, 'Hit (cache ready)', 'm', 'sm'],
        ['l', [462, 128, 178, 256], 1], ['t', 330, 214, 'Miss & old block clean', 's', 'sm'],
        ['l', [500, 142, 500, 238], 1], ['t', 508, 195, 'Miss & old block dirty', 's', 'sm'],
        ['l', [448, 290, 192, 290], 1], ['t', 320, 282, 'Memory ready', 'm', 'sm'],
        ['l', [162, 240, 450, 112], 1], ['t', 282, 168, 'Memory ready', 'e', 'sm'],
        ['t', 140, 162, 'not valid → 유지', 'm', 'sm'], ['t', 500, 362, 'memory not ready → 유지', 'm', 'sm'], ['t', 140, 362, 'memory not ready → 유지', 'm', 'sm'],
      ] },
      html: `<table><tr><th>State</th><th>동작</th></tr>
        <tr><td>Idle</td><td>valid CPU request 를 기다림</td></tr>
        <tr><td>Compare Tag</td><td>hit 이면 read/write 하고 cache ready 표시, write 면 dirty set (valid, tag 도 set)</td></tr>
        <tr><td>Write-Back</td><td>dirty 인 old block 을 memory 에 씀 → memory ready 면 Allocate</td></tr>
        <tr><td>Allocate</td><td>memory 에서 새 block 을 읽어 옴 (set valid, set tag) → memory ready 면 Compare Tag 로 돌아감</td></tr></table>
        <p>compare 와 write 를 다른 state 로 나누면 clock cycle time 을 줄일 수 있다. FSM 이 나오면 state transition table 을 만들어 논리회로로 바꾼다 (multicycle controller 와 같은 방법).</p>`,
      chk: [
        '4개 state: <b>Idle, Compare Tag, Write-Back, Allocate</b>',
        'Compare Tag 에서 hit → Idle, miss & clean → Allocate, miss & dirty → Write-Back',
        'Write-Back 끝나면(memory ready) → Allocate, Allocate 끝나면 → <b>Compare Tag</b>',
        'memory not ready 이면 Write-Back / Allocate 에 머무름',
      ],
    },
    {
      id: 'l7d6', src: 'p80–p81',
      q: 'VIPT (virtually indexed, physically tagged) cache 와 TLB 의 연결 구조를 그리세요. (어떤 주소 비트가 어디로 가는지, tag 비교 위치)',
      svg: { w: 760, h: 345, s: [
        ['t', 142, 38, 'Virtual address', 'e'], ['b', 150, 20, 260, 28, 'Virtual page number'], ['b', 410, 20, 160, 28, 'Page offset'],
        ['l', [280, 48, 280, 100], 1], ['b', 120, 100, 200, 120, 'TLB\n(VPN → PPN)'],
        ['l', [490, 48, 490, 100], 1], ['t', 496, 78, 'cache index (+ block offset)', 's', 'sm'],
        ['b', 420, 100, 260, 120, 'Cache\n(V | Tag | Data)'],
        ['t', 370, 160, '병렬 access', 'm', 'sm'],
        ['l', [220, 220, 220, 280, 370, 280], 1], ['t', 228, 256, 'PPN = physical tag', 's', 'sm'],
        ['l', [470, 220, 470, 280, 398, 280], 1], ['t', 478, 256, 'cache tag', 's', 'sm'],
        ['c', 384, 280, 14, '='], ['l', [384, 294, 384, 322], 1], ['t', 392, 322, 'Cache hit', 's'],
        ['l', [620, 220, 620, 300], 1], ['t', 628, 300, 'Data', 's'],
        ['t', 740, 336, 't_access = max(t_TLB, t_cache),  cache size ≤ page size × assoc', 'e', 'sm'],
      ] },
      chk: [
        'VPN → <b>TLB</b> → PPN (physical tag)',
        'Page offset (VA = PA 인 부분) 으로 <b>cache set 을 index</b> → TLB 를 거치지 않아도 됨',
        'TLB access 와 cache set access 가 <b>병렬</b>, 마지막에 physical tag 와 cache tag 비교',
        'alias 가 없도록 cache size = page size × associativity 이하',
      ],
    },
    {
      id: 'l7d7', src: 'p7–p8',
      q: 'Address decoder 와 bitcell array 로 이루어진 memory array (4 words × 3 bits) 를 그리세요.',
      svg: { w: 600, h: 300, s: [
        ['t', 16, 152, 'Addr', 'm', 'sm'], ['l', [6, 162, 30, 162], 1],
        ['b', 30, 60, 70, 180, 'Address\nDecoder'],
        ...[0, 1, 2, 3].flatMap(r => {
          const y = 80 + r * 45;
          return [['l', [100, y, 470, y]], ['t', 476, y + 4, `wordline${3 - r}`, 's', 'sm'],
            ...[0, 1, 2].flatMap(c => { const x = 190 + c * 110; return [['b', x - 42, y + 4, 34, 22, 'cell'], ['l', [x - 25, y, x - 25, y + 4]], ['l', [x - 8, y + 15, x, y + 15]]]; })];
        }),
        ...[0, 1, 2].flatMap(c => { const x = 190 + c * 110; return [['l', [x, 60, x, 262], 1], ['t', x, 52, `bitline${2 - c}`, 'm', 'sm'], ['t', x, 280, `Data${2 - c}`, 'm', 'sm']]; }),
        ['t', 300, 296, 'wordline = enable, 한 번에 하나만 HIGH / cell 출력은 0, 1, Z (tri-state)', 'm', 'sm'],
      ] },
      chk: [
        'Address → <b>decoder</b> → wordline 중 하나만 HIGH (주소마다 하나의 row)',
        '각 cell 은 wordline(enable) 과 bitline 에 연결',
        '같은 열의 cell 은 하나의 bitline 을 공유 (bus) → Data 출력',
        'cell 출력은 tri-state (0, 1, Z): 선택 안 된 cell 은 Z',
      ],
    },
  ],

  essay: [
    { id: 'l7e1', src: 'p19–p25',
      q: 'Processor-memory performance gap 과 locality 의 원리를 설명하고, 이를 바탕으로 memory hierarchy 와 cache 가 어떻게 동작하는지 쓰세요.',
      a: `<ul><li>CPU 성능은 매년 약 55% (2004 이후 둔화), DRAM 은 약 7% 개선 → 차이가 커짐. CPU 동작은 1ns 미만, main memory 는 약 50ns. 모든 명령어가 최소 1번(fetch), load/store 는 2번 memory access.</li>
        <li>Locality: 프로그램은 주소 공간의 작은 부분만 사용. <b>Temporal</b> (최근 접근한 것을 곧 다시 접근: loop, 반복 호출), <b>Spatial</b> (인접한 것을 접근: 순차 실행, 배열 순회).</li>
        <li>Hierarchy: 모든 것은 storage 에, 최근 접근한 것과 그 근처를 DRAM 으로, 더 최근 것을 SRAM cache 로 복사. 위로 갈수록 빠르고 작음.</li>
        <li>Cache 는 최근 데이터를 CPU 가까이 두어 temporal, 연속된 word 로 된 block 단위로 옮겨 spatial locality 를 이용 → 평균 access time(latency) 감소.</li>
        <li>locality 가 없으면 하위 memory 전체를 상위로 복사해야 해서 hierarchy 가 의미 없음. hit ratio 가 높으면 access time ≈ 최상위, size ≈ 최하위.</li></ul>`,
      k: ['temporal', 'spatial', 'locality', 'hierarchy', 'SRAM', 'DRAM', 'block', 'latency', 'hit'] },
    { id: 'l7e2', src: 'p9–p16',
      q: 'SRAM, DRAM, Flash 의 bit cell 구조와 특징(속도, 비용, 밀도, 용도)을 비교하고, DRAM 에 refresh 와 rewrite 가 필요한 이유를 설명하세요.',
      a: `<ul><li>SRAM: 6T (cross-coupled inverter 2개 + pass tr. 2개). 빠르지만 비쌈, 값 유지에 적은 전력 → cache.</li>
        <li>DRAM: 1T1C (pass tr. + capacitor). 느리지만 싸고 dense → main memory. address 를 RAS(상위)/CAS(하위)로 multiplex.</li>
        <li>Flash: floating-gate tr. 1개, FN-tunneling 으로 program/erase, 비휘발 → storage. 수천 번 쓰면 마모 → wear leveling (덜 쓴 block 으로 remap), RAM 대체 불가.</li>
        <li>DRAM refresh: capacitor 전하가 leakage 로 새므로 주기적으로(수십 ms) 모든 row 를 읽고 다시 써서 복원 → 일부 bandwidth 손실.</li>
        <li>DRAM rewrite: bitline 과 charge sharing 으로 읽어서 cell 값이 사라짐(destructive read) → sense amp 로 증폭한 값을 다시 씀.</li></ul>`,
      k: ['6T', '1T1C', 'capacitor', 'cross-coupled', 'leakage', 'refresh', 'destructive', 'wear leveling', 'cache', 'main memory'] },
    { id: 'l7e3', src: 'p17–p18',
      q: 'DRAM 의 latency 와 bandwidth 를 정의하고, SDRAM 과 DDR SDRAM 이 무엇을 어떻게 개선했는지 설명하세요.',
      a: `<ul><li>Latency: 주소를 보내고 data 를 받을 때까지 시간 (ns). 1996→2016 에 60ns → 35ns 로 2배도 개선 안 됨.</li>
        <li>Bandwidth: memory 와 CPU 사이 data 전송률 (MB/s). 800 → 25,600 MB/s 로 32배 증가.</li>
        <li>SDRAM: DRAM interface 에 clock 을 추가해 system clock 에 동기 → request/ack <b>handshaking overhead 제거</b>, 이전 작업이 끝나기 전에 다음 명령 준비.</li>
        <li><b>Burst mode</b>: 한 번의 column 주소로 연속된 data 를 clock 마다 전송 (내부에서 주소 자동 증가) → 연속 data 의 주소 전송 cycle 제거 → bandwidth 증가.</li>
        <li>DDR: clock 의 rising, falling edge 모두에서 data 전송.</li>
        <li>capacitor 충방전 시간과 CAS latency 는 그대로라 단일 요청의 latency 는 별로 줄지 않음.</li></ul>`,
      k: ['latency', 'bandwidth', 'clock', 'handshaking', 'burst', 'rising', 'falling', 'CAS'] },
    { id: 'l7e4', src: 'p37–p38',
      q: 'Cache 의 block size 를 키울 때의 장점과 단점을 miss rate 와 miss penalty 관점에서 설명하고, 이를 완화하는 방법을 쓰세요.',
      a: `<ul><li>장점: spatial locality 로 인접 data 를 미리 가져와 <b>compulsory miss 감소</b>, data 대비 tag 저장 공간 감소, DRAM 의 burst 전송 활용.</li>
        <li>단점 1: 크기가 고정된 cache 에서는 block 수가 줄어 <b>경쟁 증가(conflict miss)</b>, 안 쓰는 data 가 유용한 data 를 밀어냄(<b>pollution → capacity miss</b>) → miss rate 오히려 증가.</li>
        <li>단점 2: block 전송 시간이 늘어 <b>miss penalty 증가</b> → miss rate 감소 효과를 상쇄할 수 있음.</li>
        <li>완화: <b>early restart</b> (요청한 word 가 오면 바로 CPU 재시작), <b>critical-word-first</b> (요청 word 부터 전송), burst mode 로 memory bandwidth 증가. 보통 64B block 을 씀.</li></ul>`,
      k: ['spatial', 'compulsory', 'tag', 'conflict', 'pollution', 'capacity', 'miss penalty', 'early restart', 'critical word first', 'burst'] },
    { id: 'l7e5', src: 'p40–p41',
      q: 'Write-through 와 write-back 을 비교하고, write miss 시의 write allocate / no write allocate 정책과 보통 어떤 조합으로 쓰는지 이유와 함께 설명하세요.',
      a: `<ul><li><b>Write-through</b>: write 시 cache 와 하위 memory 를 모두 갱신. valid bit 만 필요, memory 가 항상 최신이라 coherency 가 단순, replace 시 그냥 버림. 하지만 write 에 대해서는 memory access 를 줄이지 못함.</li>
        <li><b>Write-back</b>: cache 만 갱신, valid + dirty bit 필요, dirty block 은 replace 될 때 memory 에 씀. 여러 번 써도 memory write 는 한 번 → bandwidth·전력 절약. 구현이 더 복잡.</li>
        <li><b>Write allocate</b>: write miss 를 read miss 처럼 block 을 가져와 cache 에서 갱신. <b>No write allocate</b>: 하위 memory 에만 쓰고 cache 는 그대로.</li>
        <li>WB + WA: 가져온 block 에 대한 이후 write 를 cache 안에서 처리할 수 있어 효과가 큼.</li>
        <li>WT + NWA: 어차피 모든 write 가 memory 로 가야 해서 allocate 의 이득이 적음 (초기화처럼 읽기 전에 block 전체를 쓰는 경우도 많음).</li></ul>`,
      k: ['write-through', 'write-back', 'dirty', 'valid', 'write allocate', 'no write allocate', 'replace', 'bandwidth'] },
    { id: 'l7e6', src: 'p42',
      q: 'Write buffer 의 위치와 역할을 설명하고, write-through 와 write-back 에서 각각 어떻게 쓰이는지 쓰세요.',
      a: `<ul><li>cache 와 하위 memory 사이에 위치, CPU 의 write 와 memory bus write 를 분리(decouple).</li>
        <li>memory write 는 오래 걸리므로 CPU 는 빠른 write buffer 에 주소와 data 를 쓰고 끝 → buffer 가 찰 때까지 stall 없이 계속 실행. buffer 가 가득 차면 빈 entry 가 생길 때까지 stall.</li>
        <li>Write-through: 모든 store 가 하위 memory 로 가므로 write buffer 가 processor stall 을 없애 줌.</li>
        <li>Write-back: replace 되는 dirty block 을 write back 할 때 사용.</li>
        <li>write 는 CPU 에 결과를 돌려주지 않아도 되므로 buffer 효과가 큼 (read 는 결과가 필요).</li></ul>`,
      k: ['decouple', 'stall', 'full', 'write-through', 'write-back', 'evicted', 'dirty'] },
    { id: 'l7e7', src: 'p29, p43–p54',
      q: 'Direct mapped, n-way set associative, fully associative cache 를 block 배치·검색 방법·비교기 수 측면에서 비교하고, replacement policy (LRU, Random) 를 설명하세요.',
      a: `<ul><li>Direct mapped: block 이 들어갈 곳이 하나, index = block address mod (block 수), 비교기 1개. replacement 선택지 없음.</li>
        <li>Set associative: set = index 로 선택되는 block 묶음, set 안 어디든 배치, set = block address mod (set 수). set 안의 n 개 tag 를 병렬 비교 → 비교기 n 개. (direct mapped = 1-way, fully = set 1개)</li>
        <li>Fully associative: 어디든 배치 (index 없음), 모든 entry tag 를 한 번에 비교 → entry 마다 비교기 (비쌈). conflict miss 없음.</li>
        <li>associativity ↑ → conflict miss ↓ (diminishing return: 1-way 10.3%, 2-way 8.6%, 4-way 8.3%, 8-way 8.1%), hit time ↑.</li>
        <li><b>LRU</b>: 가장 오래 안 쓴 block 교체 (과거로 미래 예측, ergodicity). block 당 log2 n 비트 counter: hit 시 접근한 way 를 0 으로, 그보다 작던 counter 만 +1. miss 시 최대값 way 를 victim (비교기 n 개, 정렬 불필요). 2-way 간단, 4-way 가능, 그 이상은 어려움.</li>
        <li><b>Random</b>: 모든 set 에 counter 하나를 매 cycle 증가, miss 때 그 값으로 교체. n &gt; 4 에서 LRU 와 성능 비슷. 빈(invalid) entry 가 있으면 먼저 사용.</li></ul>`,
      k: ['index', 'set', 'mod', 'comparator', '비교기', 'conflict', 'LRU', 'counter', 'random', 'ergodicity'] },
    { id: 'l7e8', src: 'p55–p61',
      q: 'AMAT 의 정의를 쓰고, AMAT 를 줄이기 위한 세 가지 방향과 그 사이의 trade-off, 그리고 multilevel cache 가 도움이 되는 이유를 설명하세요.',
      a: `<ul><li>AMAT = Hit time + Miss rate × Miss penalty (miss 여도 확인에 hit time 이 들어서 hit time 에는 rate 를 곱하지 않음).</li>
        <li>Hit time ↓: small & simple cache (index 시간 감소), direct mapped 는 tag 비교와 data 전송을 겹침. L1 hit time 은 CPU clock 에 영향 → L1 크기는 32~64KB 로 별로 안 커짐.</li>
        <li>Miss rate ↓: 큰 cache (capacity·conflict ↓), 높은 associativity (conflict ↓, 8-way ≈ fully), 큰 block (compulsory ↓) — 각각 3C 를 줄임.</li>
        <li>Miss penalty ↓: multilevel cache.</li>
        <li>Trade-off: 크고 associativity 높은 cache 는 miss rate 는 줄이지만 hit time 증가 → 각 항이 아니라 AMAT 자체를 최소화.</li>
        <li>Multilevel: L1 은 작게 해서 hit time·clock 단축, L2 는 크고 associative 하게 해서 L1 miss 를 많이 잡음 → miss penalty·global miss rate 감소, memory gap·bus loading 감소, trade-off 완화.</li></ul>`,
      k: ['Hit time', 'Miss rate', 'Miss penalty', 'associativity', 'block size', 'trade-off', 'multilevel', 'L1', 'L2'] },
    { id: 'l7e9', src: 'p63–p64',
      q: 'Multilevel inclusion 과 multilevel exclusion 정책을 비교하세요. (miss 처리, write, replacement 동작과 장단점)',
      a: `<ul><li><b>Inclusion</b>: L1 data 는 항상 L2 에도 있음 → 구현 단순, core 간 coherency 관리가 쉬움 (L2 만 검사).</li>
        <li>L1 miss & L2 hit: L2 → L1 복사. 둘 다 miss: memory 에서 L1 과 L2 에 모두 가져옴. L1 write 는 L1, L2 모두에 (보통 L1→L2 는 write-through, L2→memory 는 write-back 으로 bus traffic 감소).</li>
        <li>L2 의 replacement·invalidation 은 L1 으로 전파 (L1 block invalidate, dirty 면 먼저 write back).</li>
        <li><b>Exclusion</b>: L1 data 는 L2 에 없음 → 공간 낭비 방지 (예: AMD Athlon).</li>
        <li>L1 miss & L2 hit: L1 과 L2 사이 block <b>swap</b>. 둘 다 miss: memory 에서 L1 에만 가져옴. L1 에서 replace 된 block 은 L2 로 이동.</li>
        <li>L1/L2 block size 는 달라도 되지만 (L2 를 크게 하면 성능↑) 구현이 복잡해져 보통 같게 함.</li></ul>`,
      k: ['inclusion', 'exclusion', 'coherency', 'write-through', 'write-back', 'swap', 'invalidate', '공간'] },
    { id: 'l7e10', src: 'p68–p73',
      q: 'Virtual memory 의 목적과, page fault penalty 가 크다는 점 때문에 생긴 설계 결정들(page 크기, 배치 방식, page table, replacement, write policy)을 설명하세요.',
      a: `<ul><li>Physical memory 보다 큰 용량을 보여줌 (프로그래머의 overlay 부담 제거), main memory 를 storage 의 cache 처럼 사용 (locality), CPU HW 와 OS 가 함께 관리. block = page, miss = page fault.</li>
        <li>Virtual address = VPN + page offset 을 physical address 로 변환 → page 단위 relocation, 연속되지 않은 physical memory 할당.</li>
        <li>Page fault 시 disk 에서 가져와야 해서 수백만 cycle → OS 가 처리 (SW overhead 는 상대적으로 작음), disk access time 을 분산하려고 <b>page 를 크게</b>.</li>
        <li>Fault rate 를 줄이려고 <b>fully associative 배치</b> → tag 로 전부 검색은 비현실적이라 VPN 으로 바로 PTE 를 찾는 <b>page table</b> (main memory 에, process 마다, page table register 가 가리킴, PTE = PPN + valid + referenced/dirty).</li>
        <li>Replacement: LRU 를 선호하지만 비싸서 <b>reference bit</b> 로 근사 (접근 시 1, OS 가 주기적으로 0).</li>
        <li>Write: disk write 가 너무 느려 write-through 불가 → <b>write-back</b>, PTE 의 dirty bit 로 바뀐 page 만 씀.</li></ul>`,
      k: ['page', 'page fault', 'OS', 'fully associative', 'page table', 'PTE', 'VPN', 'PPN', 'valid', 'reference bit', 'dirty', 'write-back'] },
    { id: 'l7e11', src: 'p74–p78',
      q: 'TLB 가 필요한 이유와 TLB 의 구성(배치, replacement, write policy)의 이유를 쓰고, TLB miss 와 page fault 가 처리되는 과정을 설명하세요.',
      a: `<ul><li>Page table 이 main memory 에 있어 모든 access 마다 PTE 접근 + 실제 접근 두 번 필요. PTE 접근에는 locality 가 좋으므로 CPU 안에 PTE cache = <b>TLB</b> 사용 (VPN 을 tag 로, PPN 저장).</li>
        <li>크기가 작고 miss penalty 가 커서 <b>fully associative</b>, fully assoc 에 LRU 는 비싸서 <b>random</b>, miss rate 가 낮아 <b>write-back</b>. 주소 변환 critical path 에 있어 짧은 latency 필요, multilevel TLB 로 miss penalty 감소.</li>
        <li>TLB miss (page 는 memory 에 있음): CPU HW 가 memory 에서 PTE 를 가져와 다시 시도 → <b>page table walk</b>.</li>
        <li>Page fault (page 가 memory 에 없음): PTW 가 invalid PTE 를 만나 page fault → OS handler: faulting VPN 으로 PTE 찾기, disk 에서 page 위치 확인, 교체할 page 선택 (dirty 면 먼저 disk 에 씀), page 를 읽어 오고 page table 갱신, stale TLB entry invalidate → faulting 명령어부터 재시작 → 다시 TLB miss 에서 HW 가 refill.</li></ul>`,
      k: ['PTE', 'locality', 'fully associative', 'random', 'write-back', 'page table walk', 'page fault', 'OS', 'invalid', 'restart', 'refill'] },
    { id: 'l7e12', src: 'p79–p81',
      q: 'PIPT, VIVT, VIPT cache 를 비교하세요. (access 시간, aliasing 문제, VIPT 의 cache 크기 조건)',
      a: `<ul><li><b>PIPT</b>: 주소를 먼저 변환한 뒤 cache lookup → TLB 와 cache 가 직렬, t = t_TLB + t_cache (pipeline 으로 나눌 수는 있음).</li>
        <li><b>VIVT</b>: VA 로 index 와 tag → TLB 가 critical path 에서 빠져 빠름. 하지만 같은 physical 주소에 다른 VA 를 쓰는 <b>aliasing</b> 으로 중복 저장·data 불일치 가능. miss 시에는 여전히 변환 필요.</li>
        <li><b>VIPT</b>: VA 의 page offset 으로 index, TLB 결과 physical tag 로 비교 → TLB access 와 cache set access 가 병렬, t = max(t_TLB, t_cache), alias 없음.</li>
        <li>page offset 만으로 index 하려면 <b>cache size ≤ page size × associativity</b> (예: 4KB page, 32KB → 8-way 이상). RISC-V 는 PIPT 를 요구하지만 추가 logic 으로 VIPT 가능.</li></ul>`,
      k: ['PIPT', 'VIVT', 'VIPT', 'aliasing', '병렬', 'page offset', 'physical tag', 'page size', 'associativity'] },
    { id: 'l7e13', src: 'p83',
      q: 'MMU 의 구성과 역할을 쓰고, virtual memory 가 process 간 memory 보호와 공유를 어떻게 가능하게 하는지, 이를 위한 CPU 지원을 설명하세요.',
      a: `<ul><li>MMU: virtual memory 를 실현하는 CPU 안의 HW — 주소 변환과 memory 보호. TLB, page table walker, memory protection logic 포함.</li>
        <li>OS 가 process 마다 page table 로 mapping 관리: 공유할 VA 는 같은 PA 로, 각 process 의 private VA 는 서로 다른 PA 로 → 다른 process 의 memory 에 접근 불가 (isolation). page table 과 TLB 에 access right bit 필요.</li>
        <li>CPU 지원: privileged <b>supervisor(kernel) mode</b>, privileged instruction (예: RISC-V sfence.vma 로 TLB 관리), page table 등 상태 정보는 supervisor mode 에서만 접근, user ↔ supervisor mode 전환 수단 (system call exception, 예: ecall).</li></ul>`,
      k: ['MMU', 'TLB', 'page table walker', 'protection', 'page table', 'access right', 'supervisor', 'privileged', 'ecall'] },
  ],
});
