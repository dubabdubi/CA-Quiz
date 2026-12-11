// Lec6. Microarchitecture - Pipeline
(window.QUIZ = window.QUIZ || []).push({
  id: 'l6',
  title: 'Lec6 Pipeline',

  concept: [
    { id: 'l6c1', t: 'multi', src: 'p4', q: '300ps 짜리 combinational logic 을 4개 stage 로 균등하게 나누고, stage 사이와 끝에 20ps register 를 넣었습니다. (단위 생략, 소수 둘째 자리)',
      f: [{ l: 'clock period (ps)', a: ['95'] }, { l: 'latency (ps)', a: ['380'] }, { l: 'throughput (GIPS)', a: ['10.53', '10.5', '10.52'] }],
      e: 'stage = 75 + 20 = 95ps, latency = 4 × 95 = 380ps, throughput = 1/95ps ≈ 10.53 GIPS. (강의 예: 3-stage → 120ps, 360ps, 8.33 GIPS / unpipelined 320ps, 3.12 GIPS) 나눌수록 throughput 은 늘지만 latency 는 오히려 조금 늘어난다.' },
    { id: 'l6c2', t: 'ox', src: 'p3, p18', q: 'Pipelining 은 명령어 하나하나의 실행 시간(latency)을 줄여서 성능을 높인다.', a: 'X',
      e: 'Pipelining 은 throughput 을 높인다. 각 명령어의 latency 는 줄지 않고, pipeline register 때문에 약간 늘어난다.' },
    { id: 'l6c3', t: 'multi', src: 'p19', q: '설명에 맞는 hazard 종류를 쓰세요. (structural / data / control)',
      f: [{ l: '하나의 unified memory 를 동시에 씀', a: ['structural', 'structure'] }, { l: '앞 명령어의 결과값이 필요함', a: ['data'] }, { l: 'branch 결과에 따라 다음 PC 가 결정됨', a: ['control'] }] },
    { id: 'l6c4', t: 'ox', src: 'p20', q: 'Multicycle datapath(단일 memory)를 그대로 pipeline 으로 만들어도 structural hazard 는 생기지 않는다.', a: 'X',
      e: 'load/store 의 data access 와 instruction fetch 가 같은 memory 를 동시에 써야 해서 bubble 이 생긴다. 그래서 pipeline 은 instruction/data memory (또는 I-cache/D-cache) 를 분리한다.' },
    { id: 'l6c5', t: 'multi', src: 'p24', q: 'a = b + e; c = b + f; 코드 (lw, lw, add, sw, lw, add, sw) 를 forwarding 이 있는 5-stage pipeline 에서 실행할 때 걸리는 cycle 수는?',
      f: [{ l: '원래 순서', a: ['13'] }, { l: '세 번째 lw 를 앞으로 옮긴 뒤', a: ['11'] }],
      e: '7개 명령어 → 기본 5 + 6 = 11 cycle. 원래 순서는 load-use stall 2번 → 13 cycle. lw x4 를 위로 올리면 stall 이 없어 11 cycle.' },
    { id: 'l6c6', t: 'multi', src: 'p56', q: 'ForwardA 값에 따라 ALU 첫 번째 operand 가 어느 pipeline register 에서 오는지 쓰세요.',
      f: [{ l: 'ForwardA = 00', a: ['ID/EX', 'IDEX'] }, { l: 'ForwardA = 10', a: ['EX/MEM', 'EXMEM'] }, { l: 'ForwardA = 01', a: ['MEM/WB', 'MEMWB'] }],
      e: '00: register file (ID/EX), 10: 바로 앞 명령어의 ALU 결과 (EX/MEM), 01: data memory 또는 더 이전 ALU 결과 (MEM/WB).' },
    { id: 'l6c7', t: 'ox', src: 'p53', q: 'EX/MEM.RegisterRd = ID/EX.RegisterRs1 이기만 하면 무조건 forwarding 해야 한다.', a: 'X',
      e: 'forwarding 하는 명령어가 실제로 register 를 쓸 때(EX/MEM.RegWrite)만, 그리고 Rd 가 x0 가 아닐 때만 forwarding 한다.' },
    { id: 'l6c8', t: 'short', src: 'p58', q: 'add x1,x1,x2 / add x1,x1,x3 / add x1,x1,x4 순서에서, 세 번째 add 가 EX 에 있을 때 ForwardA 값은?', a: ['10'],
      e: 'EX hazard 와 MEM hazard 가 둘 다 생기지만 가장 최근 값(EX/MEM)을 써야 하므로 10. 그래서 MEM hazard 조건에 "EX hazard 가 아닐 때만" 을 추가한다.' },
    { id: 'l6c9', t: 'multi', src: 'p63', q: 'Load-use hazard 검출 조건: if ( ①.MemRead and ((②.RegisterRd = ③.RegisterRs1) or (②.RegisterRd = ③.RegisterRs2)) ) stall. ①②③ 에 들어갈 pipeline register 는?',
      f: [{ l: '①', a: ['ID/EX', 'IDEX'] }, { l: '②', a: ['ID/EX', 'IDEX'] }, { l: '③', a: ['IF/ID', 'IFID'] }],
      e: 'ID/EX 에 있는 것이 lw, IF/ID 에 있는 것이 그 값을 쓰는 명령어. ID stage 에서 검사한다.' },
    { id: 'l6c10', t: 'mc', src: 'p64', q: 'Load-use hazard 로 pipeline 을 1 cycle stall 시키는 방법으로 맞는 것은?',
      o: ['PC 와 IF/ID 의 write 를 막고(wen=0), ID/EX 의 control 값을 0(nop)으로 만든다', 'IF/ID 의 control 값을 0 으로 만들고 PC 는 계속 갱신한다', 'EX/MEM 를 flush 하고 PC 를 branch target 으로 바꾼다', 'register file 을 rising edge 에서 쓰도록 바꾼다'], a: 0,
      e: 'PC·IF/ID 를 유지 → 사용하는 명령어는 다시 decode, 다음 명령어는 다시 fetch. ID/EX control = 0 → EX, MEM, WB 에서 아무것도 쓰지 않는 nop(bubble).' },
    { id: 'l6c11', t: 'multi', src: 'p69–p71', q: 'Branch 를 ID 에서 판단하는 pipeline 에서, 비교 register 가 다음 명령어의 목적지일 때 필요한 stall 수는?',
      f: [{ l: '바로 앞 ALU 명령어', a: ['1'] }, { l: '2번째 앞 load', a: ['1'] }, { l: '바로 앞 load', a: ['2'] }, { l: '2·3번째 앞 ALU 명령어', a: ['0'] }],
      e: '2·3번째 앞 ALU → forwarding 으로 해결(0). 바로 앞 ALU 나 2번째 앞 load → 1 stall. 바로 앞 load → 2 stall.' },
    { id: 'l6c12', t: 'short', src: 'p68', q: '주소 40 의 beq x1, x3, 16 이 taken 일 때 target 주소는? (PC-relative, imm×2)', a: ['72'],
      e: '40 + 16 × 2 = 72' },
    { id: 'l6c13', t: 'multi', src: 'p28', q: 'Static branch prediction 의 heuristic: 각각 taken / not taken 중 무엇으로 예측?',
      f: [{ l: 'backward branch (loop)', a: ['taken', 't'] }, { l: 'forward branch (if-else)', a: ['not taken', 'nottaken', 'nt'] }] },
    { id: 'l6c14', t: 'short', src: 'p75', q: '1-bit predictor 로 inner loop 의 branch 는 loop 를 한 번 다 돌 때마다 몇 번 mispredict 되나요?', a: ['2', '2번'],
      e: '마지막 iteration 에서 taken 으로 예측했다가 틀리고(1), 다음에 loop 에 다시 들어올 때 첫 iteration 에서 not taken 으로 예측해서 틀림(2).' },
    { id: 'l6c15', t: 'multi', src: 'p79', q: '두 명령어 사이의 hazard 종류는? (RAW / WAW / WAR)',
      f: [{ l: 'add r0,r1,r2 → sub r4,r3,r0', a: ['RAW'] }, { l: 'add r0,r1,r2 → sub r0,r4,r5', a: ['WAW'] }, { l: 'add r2,r1,r0 → sub r0,r3,r4', a: ['WAR'] }],
      e: 'RAW: true dependency. WAW: output dependency. WAR: anti-dependency. 뒤의 두 개는 register 재사용으로 생긴 가짜 의존성.' },
    { id: 'l6c16', t: 'short', src: 'p89', q: 'Register renaming 으로 없앨 수 있는 hazard 두 가지는? (예: AAA, BBB)', a: ['WAR,WAW', 'WAW,WAR', 'WAR WAW', 'WAW WAR', 'WARWAW', 'WAWWAR'],
      e: 'WAR 와 WAW. RAW 는 진짜 데이터 흐름이라 renaming 으로 없앨 수 없다.' },
    { id: 'l6c17', t: 'multi', src: 'p78', q: '4GHz, 4-way multiple-issue 프로세서의 최대값은?',
      f: [{ l: 'peak BIPS', a: ['16'] }, { l: 'peak CPI', a: ['0.25', '1/4'] }, { l: 'peak IPC', a: ['4'] }] },
    { id: 'l6c18', t: 'ox', src: 'p30', q: 'WB stage 의 끝에도 결과를 보관하기 위한 pipeline register 가 필요하다.', a: 'X',
      e: '모든 명령어는 RF, Mem, PC 중 어딘가를 갱신하므로 WB 뒤 register 는 중복이다. WB 에서는 register file 이 pipeline register 역할을 한다.' },
    { id: 'l6c19', t: 'short', src: 'p86', q: '2-way superscalar 에서 6개 명령어가 dependency 때문에 5 cycle 에 걸쳐 실행되면 실제 IPC 는?', a: ['1.2', '6/5'],
      e: '6 / 5 = 1.2 (ideal IPC 2). OOO 로 6/4 = 1.5, register renaming 까지 하면 6/3 = 2.' },
  ],

  circuit: [
    {
      id: 'l6d1', src: 'p55, p60',
      q: 'Forwarding 을 지원하는 pipeline 의 EX stage 부분을 그리세요. (ALU 입력 mux 2개, forwarding unit, 각 pipeline register 에서 오는 경로와 입력 신호)',
      svg: { w: 820, h: 410, s: [
        ['b', 60, 40, 30, 300], ['t', 75, 32, 'ID/EX'],
        ['b', 420, 40, 30, 300], ['t', 435, 32, 'EX/MEM'],
        ['b', 640, 40, 30, 300], ['t', 655, 32, 'MEM/WB'],
        ['l', [90, 80, 200, 80], 1], ['t', 140, 74, 'RD1', 'm', 'sm'],
        ['l', [90, 200, 200, 200], 1], ['t', 140, 194, 'RD2', 'm', 'sm'],
        ['m', 200, 60, 90], ['t', 196, 78, '00', 'e', 'sm'], ['t', 196, 103, '01', 'e', 'sm'], ['t', 196, 128, '10', 'e', 'sm'],
        ['m', 200, 180, 90], ['t', 196, 198, '00', 'e', 'sm'], ['t', 196, 223, '01', 'e', 'sm'], ['t', 196, 248, '10', 'e', 'sm'],
        ['l', [218, 105, 250, 105, 250, 120, 280, 120], 1], ['l', [218, 225, 250, 225, 250, 220, 280, 220], 1],
        ['alu', 280, 90, 50, 160],
        ['l', [330, 170, 420, 170], 1],
        ['l', [450, 170, 500, 170], 1], ['d', 470, 170],
        ['b', 500, 135, 80, 70, 'Data\nmemory'],
        ['l', [580, 170, 640, 170], 1],
        ['l', [470, 170, 470, 300, 170, 300, 170, 130, 200, 130], 1], ['d', 470, 260], ['l', [470, 260, 640, 260], 1],
        ['d', 170, 250], ['l', [170, 250, 200, 250], 1],
        ['m', 720, 150, 110], ['l', [670, 170, 720, 170], 1], ['l', [670, 260, 700, 260, 700, 240, 720, 240], 1],
        ['l', [738, 205, 790, 205], 1], ['d', 760, 205], ['t', 795, 200, 'RF', 's', 'sm'],
        ['l', [760, 205, 760, 320, 150, 320, 150, 105, 200, 105], 1], ['d', 150, 225], ['l', [150, 225, 200, 225], 1],
        ['b', 240, 350, 150, 44, 'Forwarding unit'],
        ['l', [75, 340, 75, 372, 240, 372], 1], ['t', 100, 366, 'ID/EX.Rs1, Rs2', 's', 'sm'],
        ['l', [435, 340, 435, 362, 390, 362], 1], ['t', 442, 358, 'EX/MEM.Rd, RegWrite', 's', 'sm'],
        ['l', [655, 340, 655, 384, 390, 384], 1], ['t', 662, 388, 'MEM/WB.Rd, RegWrite', 's', 'sm'],
        ['l', [270, 350, 270, 160, 209, 160, 209, 148], 1, 1], ['t', 274, 343, 'ForwardA', 's', 'sm'],
        ['l', [255, 350, 255, 282, 209, 282, 209, 268], 1, 1], ['t', 251, 343, 'ForwardB', 'e', 'sm'],
      ] },
      chk: [
        'ALU 의 두 입력 앞에 각각 <b>3:1 mux</b> (ForwardA, ForwardB)',
        'mux 입력: <b>00 = ID/EX</b>(RF 값), <b>10 = EX/MEM</b> 의 ALU 결과, <b>01 = MEM/WB</b> 의 write-back 값 (mux 출력)',
        'Forwarding unit 입력: <b>ID/EX.Rs1, Rs2</b>, <b>EX/MEM.Rd·RegWrite</b>, <b>MEM/WB.Rd·RegWrite</b>',
        'Forwarding unit 출력이 두 mux 의 select',
        'Rs1, Rs2 번호를 ID/EX 에 같이 실어 보내야 EX 에서 비교 가능',
      ],
    },
    {
      id: 'l6d2', src: 'p57, p59',
      q: 'ForwardA (2비트) 를 만드는 forwarding logic 을 게이트 수준으로 그리세요. (EX hazard 와, double data hazard 를 고려한 revised MEM hazard)',
      svg: { w: 760, h: 330, s: [
        ['t', 40, 28, 'EX hazard', 's'],
        ['b', 40, 40, 170, 28, 'EX/MEM.RegWrite'], ['b', 40, 75, 170, 28, 'EX/MEM.Rd ≠ 0'], ['b', 40, 110, 170, 28, 'EX/MEM.Rd = ID/EX.Rs1'],
        ['l', [210, 54, 260, 54]], ['l', [210, 89, 260, 89]], ['l', [210, 124, 260, 124]],
        ['g', 'and', 260, 40, 100],
        ['l', [330, 90, 600, 90], 1], ['d', 400, 90], ['t', 606, 94, 'ForwardA[1]  (→ 10)', 's'],
        ['l', [400, 90, 400, 125, 310, 125, 310, 155, 320, 155]], ['g', 'not', 320, 140],
        ['l', [353, 155, 370, 155, 370, 180, 440, 180]],
        ['t', 40, 182, 'MEM hazard (revised)', 's'],
        ['b', 40, 190, 170, 28, 'MEM/WB.RegWrite'], ['b', 40, 225, 170, 28, 'MEM/WB.Rd ≠ 0'], ['b', 40, 260, 170, 28, 'MEM/WB.Rd = ID/EX.Rs1'],
        ['l', [210, 204, 440, 204]], ['l', [210, 239, 440, 239]], ['l', [210, 274, 440, 274]],
        ['g', 'and', 440, 170, 130],
        ['l', [525, 235, 600, 235], 1], ['t', 606, 239, 'ForwardA[0]  (→ 01)', 's'],
        ['t', 380, 318, 'ForwardB 도 Rs1 대신 ID/EX.Rs2 로 같은 회로', 'm', 'sm'],
      ] },
      chk: [
        'EX hazard: <b>EX/MEM.RegWrite · (EX/MEM.Rd ≠ 0) · (EX/MEM.Rd = ID/EX.Rs1)</b> → ForwardA = 10',
        'MEM hazard: <b>MEM/WB.RegWrite · (MEM/WB.Rd ≠ 0) · (MEM/WB.Rd = ID/EX.Rs1)</b> → ForwardA = 01',
        'Revised: MEM hazard 에 <b>NOT(EX hazard)</b> 를 AND → 둘 다 맞으면 더 최근인 EX/MEM 값 사용',
        '마지막 AND 가 필요한 이유: EX hazard 가 false 일 때 무조건 01 이 나오면 안 되고, MEM hazard 가 false 면 00 이 되어야 함',
      ],
    },
    {
      id: 'l6d3', src: 'p63–p66',
      q: 'Load-use hazard 를 처리하는 hazard detection unit 의 논리와 출력이 연결되는 곳(PC, IF/ID, ID/EX control mux)을 그리세요.',
      svg: { w: 900, h: 290, s: [
        ['b', 40, 40, 200, 28, 'ID/EX.Rd = IF/ID.Rs1'], ['b', 40, 80, 200, 28, 'ID/EX.Rd = IF/ID.Rs2'],
        ['l', [240, 54, 284, 54]], ['l', [240, 94, 284, 94]],
        ['g', 'or', 280, 44, 60],
        ['b', 40, 130, 200, 28, 'ID/EX.MemRead'],
        ['l', [330, 74, 380, 74]], ['l', [240, 144, 380, 144]],
        ['g', 'and', 380, 60, 100],
        ['l', [450, 110, 500, 110]], ['d', 500, 110], ['t', 478, 102, 'stall', 'm', 'sm'],
        ['l', [500, 110, 500, 60, 540, 60]], ['g', 'not', 540, 45],
        ['l', [573, 60, 610, 60], 1], ['t', 616, 64, 'PCWrite, IF/IDWrite (stall 이면 0 → 유지)', 's'],
        ['l', [500, 110, 500, 170, 609, 170, 609, 194], 1],
        ['m', 600, 190, 70],
        ['l', [540, 210, 600, 210], 1], ['t', 534, 214, 'Control', 'e', 'sm'],
        ['l', [580, 250, 600, 250], 1], ['t', 574, 254, '0', 'e'],
        ['t', 596, 208, '0', 'e', 'sm'], ['t', 596, 241, '1', 'e', 'sm'],
        ['l', [618, 225, 680, 225], 1], ['t', 686, 229, 'ID/EX 의 WB·M·EX control', 's'],
        ['t', 450, 278, 'stall = ID/EX.MemRead · ((ID/EX.Rd = IF/ID.Rs1) + (ID/EX.Rd = IF/ID.Rs2))  →  bubble(nop) 1개 삽입', 'm', 'sm'],
      ] },
      chk: [
        '입력: <b>ID/EX.MemRead</b>, <b>ID/EX.RegisterRd</b>, <b>IF/ID.RegisterRs1, Rs2</b>',
        '(Rd=Rs1) OR (Rd=Rs2) 를 MemRead 와 AND → stall',
        'stall 이면 <b>PCWrite = 0, IF/IDWrite = 0</b> (wen=0 → 다시 fetch / decode)',
        'stall 이면 control mux 가 <b>0</b> 을 골라 ID/EX 의 control 을 모두 0 → nop',
        '1 cycle 뒤에는 lw 가 MEM 을 끝내서 MEM/WB 에서 forwarding 가능',
      ],
    },
    {
      id: 'l6d4', src: 'p76',
      q: '2-bit branch predictor 의 FSM 을 그리세요. (4개 state, taken / not taken 전이, 각 state 의 예측)',
      svg: { w: 760, h: 220, s: [
        ['c', 100, 110, 44, 'Strongly\nTaken'], ['c', 280, 110, 44, 'Weakly\nTaken'],
        ['c', 460, 110, 44, 'Weakly\nNot taken'], ['c', 640, 110, 44, 'Strongly\nNot taken'],
        ['t', 100, 52, '11', 'm', 'sm'], ['t', 280, 52, '10', 'm', 'sm'], ['t', 460, 52, '01', 'm', 'sm'], ['t', 640, 52, '00', 'm', 'sm'],
        ['t', 100, 36, 'T 이면 유지'], ['t', 640, 36, 'NT 이면 유지'],
        ['l', [144, 100, 236, 100], 1], ['t', 190, 94, 'NT', 'm', 'sm'], ['l', [236, 122, 144, 122], 1], ['t', 190, 138, 'T', 'm', 'sm'],
        ['l', [324, 100, 416, 100], 1], ['t', 370, 94, 'NT', 'm', 'sm'], ['l', [416, 122, 324, 122], 1], ['t', 370, 138, 'T', 'm', 'sm'],
        ['l', [504, 100, 596, 100], 1], ['t', 550, 94, 'NT', 'm', 'sm'], ['l', [596, 122, 504, 122], 1], ['t', 550, 138, 'T', 'm', 'sm'],
        ['t', 190, 190, 'Predict Taken'], ['t', 550, 190, 'Predict Not taken'],
      ] },
      chk: [
        '4개 state: Strongly / Weakly Taken, Weakly / Strongly Not taken (2비트)',
        'Taken 이면 Taken 쪽으로, Not taken 이면 Not taken 쪽으로 한 칸 이동',
        '<b>두 번 연속 mispredict</b> 해야 예측이 바뀜',
        '1-bit 의 inner loop 2번 mispredict 문제 → 마지막 iteration 1번만 틀림',
      ],
    },
    {
      id: 'l6d5', src: 'p60 (추가해 보기)',
      q: 'lw 다음에 바로 sw 로 같은 값을 저장하는 memory copy (lw x1,0(x2) / sw x1,0(x3)) 를 stall 없이 하도록 MEM stage 에 forwarding path 를 추가해 그리세요.',
      svg: { w: 760, h: 310, s: [
        ['b', 80, 40, 30, 220], ['t', 95, 32, 'EX/MEM'],
        ['b', 480, 40, 30, 220], ['t', 495, 32, 'MEM/WB'],
        ['b', 220, 80, 110, 110, 'Data\nMemory'],
        ['l', [110, 110, 220, 110], 1], ['t', 150, 104, 'ALU result (주소)', 'm', 'sm'],
        ['l', [110, 155, 160, 155], 1], ['t', 112, 148, 'B (rs2 값)', 's', 'sm'],
        ['m', 160, 140, 60], ['t', 156, 153, '0', 'e', 'sm'], ['t', 156, 183, '1', 'e', 'sm'],
        ['l', [178, 170, 220, 170], 1], ['t', 226, 174, 'WD', 's', 'sm'],
        ['l', [330, 135, 480, 135], 1], ['t', 400, 129, 'Read data', 'm', 'sm'],
        ['l', [510, 135, 560, 135, 560, 230, 140, 230, 140, 185, 160, 185], 1], ['d', 560, 135], ['l', [560, 135, 600, 135], 1], ['t', 606, 139, '→ WB', 's', 'sm'],
        ['l', [169, 272, 169, 196], 1, 1],
        ['t', 180, 284, 'sel = MEM/WB.MemRead · EX/MEM.MemWrite\n· (MEM/WB.Rd = EX/MEM.Rs2) · (MEM/WB.Rd ≠ 0)', 's', 'sm'],
      ] },
      chk: [
        'Data memory 의 <b>write data</b> 입력 앞에 2:1 mux 추가',
        'mux 입력: EX/MEM 의 B(rs2 값) / <b>MEM/WB 의 load 결과 (Read data)</b>',
        '선택 조건: MEM/WB 가 lw, EX/MEM 이 sw, <b>MEM/WB.Rd = EX/MEM.Rs2</b>, Rd ≠ 0',
        'EX/MEM 에 rs2 번호를 실어 보내야 비교 가능',
      ],
    },
    {
      id: 'l6d6', src: 'p63–p65',
      q: 'forwarding 과 hazard detection 이 있는 5-stage pipeline 에서 아래 코드의 pipeline diagram 을 그리세요. (stall 위치 표시, 총 cycle 수)',
      code: 'lw  x1, 0(x2)\nsub x4, x1, x5\nand x6, x1, x7\nor  x8, x1, x9',
      html: `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
        <tr><td>lw</td><td>IF</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td></td><td></td><td></td><td></td></tr>
        <tr><td>sub</td><td></td><td>IF</td><td>ID</td><td><b>ID</b></td><td>EX</td><td>MEM</td><td>WB</td><td></td><td></td></tr>
        <tr><td>and</td><td></td><td></td><td>IF</td><td><b>IF</b></td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td></td></tr>
        <tr><td>or</td><td></td><td></td><td></td><td></td><td>IF</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td></tr></table>
        <p>cycle 3 에 sub 가 ID 에서 load-use hazard 검출 → cycle 4 에 sub 는 다시 decode, and 는 다시 fetch, EX 에는 bubble(nop). sub 의 EX(5) 에서 MEM/WB 로부터 x1 forwarding. 총 <b>9 cycle</b> (stall 없으면 8).</p>`,
      chk: [
        'lw 바로 뒤 sub 에 <b>1 cycle stall</b> (bubble)',
        'stall cycle 에 sub 는 ID 반복, and 는 IF 반복',
        'sub 는 MEM/WB 에서, and 는 RF(또는 MEM/WB) 에서 x1 을 받음',
        '총 9 cycle',
      ],
    },
  ],

  essay: [
    { id: 'l6e1', src: 'p3, p17–p18',
      q: 'Pipelining 이 성능을 높이는 원리를 throughput 과 latency 관점에서 설명하고, stage 가 균형적이지 않을 때의 영향과 overhead 를 쓰세요.',
      a: `<ul><li>처리를 독립적인 stage 로 나누고 stage 사이에 pipeline register 를 넣어 여러 명령어를 겹쳐(overlap) 실행.</li>
        <li>stage 수만큼 clock 주기가 짧아지고(가장 긴 stage 가 clock 결정), overlap 으로 CPI → 1 → <b>throughput = 1/(CPI × Tclk)</b> 증가.</li>
        <li>각 명령어의 <b>latency 는 줄지 않음</b> (오히려 register 때문에 약간 증가). 여러 개를 처리하는 전체 시간이 줄어드는 것.</li>
        <li>stage 가 balanced 이면 Tclk(pipelined) = Tclk(non-pipelined) / stage 수. Unbalanced 이면 가장 느린 stage 에 맞춰지므로 speedup 이 줄어듦.</li>
        <li>pipeline register 로 인한 latency·면적 overhead, 그리고 hazard 로 인한 stall 이 throughput 을 떨어뜨림.</li></ul>`,
      k: ['stage', 'pipeline register', 'overlap', 'throughput', 'latency', 'CPI', 'clock', 'balanced', 'overhead'] },
    { id: 'l6e2', src: 'p19–p25',
      q: 'Pipeline 의 세 가지 hazard 를 정의하고, 각각의 대표적인 해결 방법을 설명하세요.',
      a: `<ul><li>Hazard: 다음 명령어를 다음 cycle 에 시작하지 못하게 해 throughput 을 떨어뜨리는 상황.</li>
        <li><b>Structural</b>: 필요한 자원이 사용 중 (예: 단일 unified memory) → 자원 추가, instruction/data memory(cache) 분리.</li>
        <li><b>Data</b>: 앞 명령어의 결과가 필요한 data dependency → <b>forwarding(bypassing)</b>, load-use 는 1 cycle stall + forwarding, compiler 의 code scheduling.</li>
        <li><b>Control</b>: branch 결과에 따라 다음 PC 가 정해짐 → branch 판단 HW 를 ID 로 옮김, branch prediction (not taken 예측 + 틀리면 flush, static/dynamic), BTB.</li></ul>`,
      k: ['structural', 'data', 'control', 'forwarding', 'stall', 'scheduling', 'prediction', 'flush', '분리'] },
    { id: 'l6e3', src: 'p52–p53, p57',
      q: 'Forwarding 이 필요한 때를 검출하는 조건(EX hazard, MEM hazard)을 쓰고, RegWrite 와 Rd ≠ 0 조건이 왜 필요한지 설명하세요.',
      a: `<ul><li>Register 번호를 pipeline 을 따라 전달 (ID/EX.RegisterRs1, Rs2 등).</li>
        <li>EX hazard: EX/MEM.RegWrite and EX/MEM.Rd ≠ 0 and EX/MEM.Rd = ID/EX.Rs1 (Rs2) → ForwardA (B) = 10.</li>
        <li>MEM hazard: MEM/WB.RegWrite and MEM/WB.Rd ≠ 0 and MEM/WB.Rd = ID/EX.Rs1 (Rs2) → ForwardA (B) = 01.</li>
        <li><b>RegWrite</b>: forwarding 해 주는 명령어가 실제로 register 를 쓰는 경우에만 의미 있음 (sw, beq 처럼 Rd 필드가 있어도 안 쓰는 명령어 제외).</li>
        <li><b>Rd ≠ x0</b>: x0 는 항상 0 이므로, x0 에 쓰는 명령어의 결과를 forwarding 하면 잘못된 값이 들어감.</li></ul>`,
      k: ['ID/EX', 'EX/MEM', 'MEM/WB', 'Rs1', 'Rd', 'RegWrite', 'x0', '10', '01'] },
    { id: 'l6e4', src: 'p58–p59',
      q: 'Double data hazard 가 무엇인지 예를 들어 설명하고, 이 때문에 MEM hazard 조건을 어떻게 고쳐야 하는지 쓰세요.',
      a: `<ul><li>예: add x1,x1,x2 / add x1,x1,x3 / add x1,x1,x4 → 세 번째 명령어가 앞의 두 명령어 모두와 hazard (EX, MEM hazard 동시 발생).</li>
        <li>가장 최근 결과를 써야 하는데, MEM stage(EX/MEM) 에 있는 것이 WB(MEM/WB) 보다 최신.</li>
        <li>그래서 MEM hazard 는 <b>EX hazard 조건이 참이 아닐 때만</b> forwarding: MEM/WB.RegWrite and MEM/WB.Rd ≠ 0 and <b>not(EX/MEM.RegWrite and EX/MEM.Rd ≠ 0 and EX/MEM.Rd = ID/EX.Rs1)</b> and MEM/WB.Rd = ID/EX.Rs1 → ForwardA = 01.</li></ul>`,
      k: ['EX hazard', 'MEM hazard', '최근', 'EX/MEM', 'MEM/WB', 'not'] },
    { id: 'l6e5', src: 'p61–p65',
      q: 'Load-use data hazard 가 forwarding 만으로 해결되지 않는 이유와, hazard detection unit 이 pipeline 을 stall 시키는 방법을 설명하세요.',
      a: `<ul><li>lw 가 쓰는 값은 <b>MEM stage 가 끝나야</b> 나오는데, 바로 뒤 명령어는 lw 가 MEM 에 들어갈 때 EX 에서 그 값이 필요 → <b>시간을 거슬러 forwarding 할 수 없음</b>.</li>
        <li>사용하는 명령어를 결과가 나올 때까지 늦춰야 함. ID stage 에서 검사: if (ID/EX.MemRead and (ID/EX.Rd = IF/ID.Rs1 or ID/EX.Rd = IF/ID.Rs2)) stall.</li>
        <li>Stall 방법: <b>PC 와 IF/ID register 의 update 를 막음(wen=0)</b> → 사용하는 명령어는 다시 decode, 다음 명령어는 다시 fetch.</li>
        <li><b>ID/EX 의 control 값을 0</b> 으로 → EX, MEM, WB 에서 아무 것도 쓰지 않는 nop (bubble).</li>
        <li>1 cycle stall 뒤에는 MEM/WB 에서 EX 로 forwarding 가능. compiler 의 code scheduling 으로 stall 을 피할 수도 있음.</li></ul>`,
      k: ['MEM', 'EX', '시간', 'ID/EX.MemRead', 'IF/ID', 'wen', 'nop', 'bubble', 'control', 'forwarding'] },
    { id: 'l6e6', src: 'p25–p27, p67–p68, p77',
      q: 'Control hazard 의 원인과 이를 줄이는 방법들(branch 판단을 ID 로 이동, branch prediction, flush, BTB)을 설명하세요.',
      a: `<ul><li>Branch 가 다음 fetch 할 명령어를 결정하는데, branch 가 아직 ID(또는 MEM) 에 있을 때 IF 는 이미 다음 명령어를 fetch 해야 함 → 맞는 명령어를 못 가져올 수 있음.</li>
        <li>기본 pipeline 은 branch 결과가 MEM 에서 나옴 → 뒤에 들어온 명령어들을 flush.</li>
        <li><b>Branch 판단 HW(target adder, register comparator)를 ID 로 이동</b> → branch delay 감소. 그래도 1 cycle stall 남음 (비교 register 에 대한 data hazard 도 생김).</li>
        <li><b>Branch prediction</b>: 결과를 예측하고 틀렸을 때만 stall. 간단히 not taken 으로 예측해 다음 명령어를 바로 fetch, taken 이면 flush (control 값 0).</li>
        <li>Deep pipeline 은 판단이 늦어 penalty 가 커서 dynamic prediction (branch history table) 사용.</li>
        <li>예측을 해도 target 주소 계산이 필요하므로 <b>branch target buffer</b> (PC 로 index 하는 target 주소 cache) 로 hit 이고 taken 예측이면 바로 target fetch.</li></ul>`,
      k: ['branch', 'ID', 'stall', 'prediction', 'not taken', 'flush', 'dynamic', 'target', 'BTB', 'branch target buffer'] },
    { id: 'l6e7', src: 'p28, p74–p76',
      q: 'Static branch prediction 과 dynamic branch prediction 을 비교하고, 1-bit predictor 의 단점과 2-bit predictor 가 이를 해결하는 방법을 설명하세요.',
      a: `<ul><li>Static: 전형적인 branch 동작에 기반한 heuristic → backward(loop) 는 taken, forward(if-else) 는 not taken 으로 예측.</li>
        <li>Dynamic: HW 가 실제 branch 동작을 측정(최근 history 를 기록) 해서 미래도 그 경향이 이어진다고 가정 (<b>ergodicity</b>). branch prediction buffer(branch history table) 를 branch 주소로 index, 틀리면 flush 하고 예측을 뒤집음.</li>
        <li>1-bit 단점: inner loop branch 가 두 번 mispredict — 마지막 iteration 에서 taken 으로 틀리고, 다음에 다시 들어올 때 첫 iteration 에서 not taken 으로 틀림.</li>
        <li>2-bit: Strongly/Weakly Taken/Not taken 4 state, <b>두 번 연속 틀려야</b> 예측을 바꿈 → loop 마지막에 한 번 틀려도 예측이 taken 으로 유지되어 1번만 mispredict.</li></ul>`,
      k: ['backward', 'forward', 'history', 'ergodicity', 'inner loop', '두 번', 'Strongly', 'Weakly'] },
    { id: 'l6e8', src: 'p78–p89',
      q: 'ILP 를 높이는 방법으로 deeper pipeline 과 multiple issue 를 설명하고, static multiple issue(VLIW) 와 dynamic multiple issue(superscalar) 를 비교하세요. OOO 와 register renaming 의 역할도 쓰세요.',
      a: `<ul><li>Deeper pipeline: stage 당 일을 줄여 clock cycle 단축. Multiple issue: pipeline 을 여러 개 복제해 cycle 당 여러 명령어 시작 → CPI &lt; 1, IPC 사용 (예: 4GHz 4-way → 16 BIPS, IPC 4). 실제로는 dependency 가 줄임.</li>
        <li><b>Static (VLIW)</b>: compiler 가 같이 issue 할 명령어를 issue packet 으로 묶고 hazard 를 피함. 다른 processor 모델로 가면 재컴파일 필요.</li>
        <li><b>Dynamic (superscalar)</b>: CPU 가 명령어 흐름을 보고 매 cycle 0, 1, 2… 개를 issue, hazard 를 runtime 에 해결. 코드는 pipeline 구조와 무관하게 항상 올바르게 실행.</li>
        <li>Dynamic scheduling 이유: cache miss 같은 stall 은 예측 불가, branch 결과는 동적으로 결정.</li>
        <li>OOO: 여러 명령어를 미리 보고 dependency 가 없으면 순서를 바꿔 issue (scoreboard 로 대기 명령어·functional unit·dependency 추적).</li>
        <li>Register renaming: register 재사용으로 생긴 가짜 의존성 <b>WAR, WAW</b> 를 없앰 (RAW 는 true dependency).</li></ul>`,
      k: ['IPC', 'VLIW', 'compiler', 'superscalar', 'runtime', 'cache miss', 'OOO', 'scoreboard', 'WAR', 'WAW', 'RAW'] },
  ],
});
