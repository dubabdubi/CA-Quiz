// Lec5. Microarchitecture - Multicycle
(window.QUIZ = window.QUIZ || []).push({
  id: 'l5',
  title: 'Lec5 Multicycle',

  concept: [
    { id: 'l5c1', t: 'ox', src: 'p2', q: 'Single-cycle 프로세서의 cycle time 은 가장 느린 명령어(lw)에 의해 결정되므로, R-type·beq 도 lw 만큼의 cycle 을 쓰게 된다.', a: 'O',
      e: 'Single-cycle 은 모든 명령어가 1 cycle 이므로 가장 긴 lw 경로에 clock 을 맞춘다. 빨리 끝나는 R-type, beq 는 남는 시간을 낭비한다.' },
    { id: 'l5c2', t: 'multi', src: 'p3, p39', q: '각 명령어가 multicycle 에서 몇 cycle 걸리는지 쓰세요.',
      f: [{ l: 'lw', a: ['5'] }, { l: 'sw', a: ['4'] }, { l: 'R-type', a: ['4'] }, { l: 'beq', a: ['3'] }],
      e: 'lw: F-D-E-M-W(5), R-type·sw: 4, beq: F-D-E(3). 앞의 두 단계(Fetch, Decode)는 모든 명령어가 같다.' },
    { id: 'l5c3', t: 'ox', src: 'p3', q: 'Multicycle 의 5번째 step 은 모든 명령어에 공통인 "Write-Back" 단계라고 부르는 것이 정확하다.', a: 'X',
      e: 'R-type 은 4번째 step 에서 write-back 이 일어난다. 그래서 5번째 step 은 "Load completion(memory read complete)" 이라고 해야 한다.' },
    { id: 'l5c4', t: 'short', src: 'p4', q: 'Multicycle datapath 에서 instruction memory 와 data memory 를 하나로 합친 구조를 무엇이라 하나요? (영어 이름 하나)', a: ['Princeton', 'Princeton architecture', 'Von Neumann', 'von neumann architecture', '폰노이만'],
      e: 'Princeton architecture (= Von Neumann architecture). 명령어와 데이터를 같은 unified memory 에 둔다.' },
    { id: 'l5c5', t: 'multi', src: 'p4', q: 'Temporary register 를 역할에 따라 나누세요. (essential data preserving / cycle boundary)',
      f: [{ l: 'IR', a: ['essential', 'essential data preserving', '필수'] }, { l: 'MDR', a: ['cycle boundary', 'boundary', '경계'] }, { l: 'ALUOut', a: ['essential', 'essential data preserving', '필수'] }, { l: 'A, B', a: ['cycle boundary', 'boundary', '경계'] }],
      e: 'IR, ALUOut, OldPC: essential data preserving. A, B, MDR: 주로 cycle boundary (cycle 사이 경계를 분명히 하기 위한 것).' },
    { id: 'l5c6', t: 'short', src: 'p7, p12', q: 'Fetch 에서 IRWrite = 1 일 때, IR 과 같은 시점에 함께 저장되는 레지스터는?', a: ['OldPC', 'Old PC'],
      e: 'IRWrite 가 instr fetch 시점이므로 IR ← Mem[PC] 와 동시에 OldPC ← PC 가 저장된다. beq 의 target 계산(OldPC + Imm)에 쓰인다.' },
    { id: 'l5c7', t: 'multi', src: 'p7', q: 'ALUSrcA / ALUSrcB 조합으로 ALU 가 하는 계산을 쓰세요. (예: PC+4)',
      f: [{ l: 'A=00, B=10', a: ['PC+4'] }, { l: 'A=01, B=01', a: ['OldPC+ImmExt', 'OldPC+Imm', 'OldPC+offset'] }, { l: 'A=10, B=00', a: ['A+B', 'AopB', 'A op B'] }, { l: 'A=10, B=01', a: ['A+ImmExt', 'A+Imm'] }],
      e: 'SrcA: 00 PC, 01 OldPC, 10 A / SrcB: 00 B, 01 ImmExt, 10 4. 두 선택 신호는 따로 들어가므로 "00: PC+B" 식으로 묶어 읽으면 안 된다.' },
    { id: 'l5c8', t: 'short', src: 'p9', q: 'PCWrite 신호를 PCUpdate, Branch, Zero 로 식으로 쓰세요.', a: ['PCUpdate+(Branch*Zero)', 'PCUpdate|(Branch&Zero)', 'PCUpdateor(BranchandZero)', 'PCUpdate+Branch*Zero', 'PCUpdate+Branch·Zero', '(Branch&Zero)|PCUpdate', 'PCUpdate||(Branch&&Zero)'],
      e: 'PCWrite = PCUpdate + (Branch · Zero). Fetch 의 PCUpdate 와, beq 의 EXE 단계 비교 결과(Branch & Zero)를 OR 한다.' },
    { id: 'l5c9', t: 'ox', src: 'p13', q: 'A, B 레지스터는 write enable 신호가 있어야 한다. (매 cycle 덮어쓰면 값이 깨지기 때문)', a: 'X',
      e: 'IR 이 그대로이므로 Reg[Rs1], Reg[Rs2] 는 계속 같은 값을 내보낸다. 그래서 A, B 는 enable 없이 clock 만으로 매 cycle write 되어도 EXE 까지 값이 유지된다. MDR, ALUOut 도 값이 필요한 cycle 이 끝난 뒤에 garbage 로 덮이므로 문제없다.' },
    { id: 'l5c10', t: 'multi', src: 'p11–p31', q: '각 state 에서 MemtoReg 값(2비트)은?',
      f: [{ l: 'S0 Fetch', a: ['10'] }, { l: 'S3 MemRead', a: ['00'] }, { l: 'S4 MemWB', a: ['01'] }, { l: 'S7 ALUWB', a: ['00'] }],
      e: 'MemtoReg 00: ALUOut, 01: MDR, 10: ALUResult. Fetch 는 PC+4 (ALUResult) 를 PC 로, MemRead 는 ALUOut(주소)을 Adr 로, MemWB 는 MDR 을 RF 로, ALUWB 는 ALUOut 을 RF 로 보낸다.' },
    { id: 'l5c11', t: 'short', src: 'p31, p34', q: 'beq 의 branch target address 는 어느 state 에서 계산되나요? (state 이름)', a: ['Decode', 'S1', 'S1 Decode', 'ID'],
      e: 'Decode(S1) 에서 ALU 가 놀고 있으므로 ALUOut ← OldPC + ImmExt 를 미리 계산한다. 조건 비교(A−B)는 S8 BEQ 에서 한다.' },
    { id: 'l5c12', t: 'short', src: 'p39', q: 'loads 20%, stores 10%, branches 20%, R-type 50% 일 때 multicycle 의 평균 CPI 는?', a: ['4', '4.0', '4.00'],
      e: '0.2×5 + (0.1+0.5)×4 + 0.2×3 = 1.0 + 2.4 + 0.6 = 4.0 (강의 예: 25/10/13/52% → 4.12)' },
    { id: 'l5c13', t: 'short', src: 'p38', q: 'S0~S8 의 9개 state 를 저장하려면 state register 는 최소 몇 비트?', a: ['4', '4bit', '4비트'],
      e: '2^3 = 8 < 9 ≤ 16 = 2^4 이므로 4비트 (binary encoding).' },
    { id: 'l5c14', t: 'mc', src: 'p5', q: 'Multicycle control FSM 에서 control output 은 무엇의 함수인가요? (Moore machine)',
      o: ['현재 state 만', '현재 state 와 현재 입력(op)', '다음 state 만', '현재 입력(op) 만'], a: 0,
      e: 'Next state = fn(current state, current inputs), Control output = fo(current state).' },
  ],

  circuit: [
    {
      id: 'l5d1', src: 'p4, p6',
      q: 'Multicycle datapath 를 그리세요. (unified memory, IR·OldPC·MDR·A·B·ALUOut, SrcA/SrcB/Result mux 와 control 신호 포함)',
      svg: { w: 900, h: 400, s: [
        ['b', 30, 180, 44, 44, 'PC'], ['t', 52, 172, 'PCWrite(EN)', 'm', 'sm'],
        ['l', [74, 202, 100, 202], 1],
        ['m', 100, 180, 60, 'AdrSrc'], ['t', 94, 192, '0', 'e', 'sm'], ['t', 94, 222, '1', 'e', 'sm'],
        ['l', [118, 210, 140, 210], 1],
        ['b', 140, 160, 110, 100, 'Instr / Data\nMemory'], ['t', 195, 152, 'MemWrite', 'm', 'sm'],
        ['t', 146, 214, 'A', 's', 'sm'], ['t', 146, 250, 'WD', 's', 'sm'], ['t', 244, 199, 'RD', 'e', 'sm'],
        ['l', [250, 195, 270, 195]], ['d', 270, 195], ['l', [270, 195, 270, 175, 300, 175], 1], ['l', [270, 195, 270, 260, 300, 260], 1],
        ['b', 300, 150, 44, 50, 'IR'], ['t', 322, 144, 'IRWrite', 'm', 'sm'],
        ['b', 300, 240, 44, 40, 'MDR'],
        ['b', 300, 60, 44, 44, 'OldPC'],
        ['d', 84, 202], ['l', [84, 202, 84, 82, 300, 82], 1],
        ['l', [84, 82, 84, 30, 580, 30, 580, 80, 590, 80], 1],
        ['l', [344, 175, 368, 175]], ['d', 368, 175], ['l', [368, 165, 368, 288]],
        ['l', [368, 165, 390, 165], 1], ['l', [368, 190, 390, 190], 1], ['l', [368, 215, 390, 215], 1], ['l', [368, 288, 390, 288], 1],
        ['b', 390, 140, 100, 100], ['t', 440, 132, 'Register File (RegWrite)', 'm', 'sm'], ['t', 486, 172, 'RD1', 'e', 'sm'], ['t', 486, 224, 'RD2', 'e', 'sm'],
        ['t', 394, 169, 'A1 ← 19:15', 's', 'sm'], ['t', 394, 194, 'A2 ← 24:20', 's', 'sm'], ['t', 394, 219, 'A3 ← 11:7', 's', 'sm'], ['t', 394, 236, 'WD3', 's', 'sm'],
        ['b', 390, 270, 100, 36, 'ImmGen'],
        ['l', [490, 168, 520, 168], 1], ['l', [490, 220, 520, 220], 1],
        ['b', 520, 150, 32, 36, 'A'], ['b', 520, 202, 32, 36, 'B'],
        ['l', [344, 82, 570, 82, 570, 110, 590, 110], 1],
        ['l', [552, 168, 575, 168, 575, 150, 590, 150], 1],
        ['m', 590, 60, 110, 'ALUSrcA'], ['t', 586, 78, '00', 'e', 'sm'], ['t', 586, 108, '01', 'e', 'sm'], ['t', 586, 140, '10', 'e', 'sm'],
        ['d', 560, 220], ['l', [552, 220, 590, 220], 1],
        ['l', [490, 288, 570, 288, 570, 260, 590, 260], 1],
        ['t', 568, 304, '4', 'm'], ['l', [575, 300, 590, 300], 1],
        ['m', 590, 200, 120, 'ALUSrcB'], ['t', 586, 210, '00', 'e', 'sm'], ['t', 586, 250, '01', 'e', 'sm'], ['t', 586, 290, '10', 'e', 'sm'],
        ['l', [608, 115, 625, 115, 625, 140, 640, 140], 1], ['l', [608, 260, 625, 260, 625, 240, 640, 240], 1],
        ['alu', 640, 100, 50, 180], ['t', 665, 94, 'ALUControl', 'm', 'sm'], ['t', 694, 260, 'Zero', 's', 'sm'],
        ['l', [690, 190, 730, 190], 1], ['d', 710, 190],
        ['b', 730, 172, 50, 36, 'ALUOut'],
        ['l', [780, 190, 800, 190, 800, 170, 820, 170], 1],
        ['l', [344, 260, 352, 260, 352, 345, 810, 345, 810, 215, 820, 215], 1],
        ['l', [710, 190, 710, 320, 805, 320, 805, 260, 820, 260], 1],
        ['m', 820, 150, 130, 'MemtoReg'], ['t', 816, 160, '00', 'e', 'sm'], ['t', 816, 205, '01', 'e', 'sm'], ['t', 816, 250, '10', 'e', 'sm'],
        ['l', [838, 215, 860, 215, 860, 380, 20, 380, 20, 202, 30, 202], 1], ['t', 875, 210, 'Result', 'm', 'sm'],
        ['d', 90, 380], ['l', [90, 380, 90, 240, 100, 240], 1],
        ['d', 378, 380], ['l', [378, 380, 378, 232, 390, 232], 1],
        ['l', [560, 220, 560, 362, 125, 362, 125, 245, 140, 245], 1],
      ] },
      chk: [
        'Instruction 과 Data 가 <b>하나의 memory</b> (Instr/Data Memory) 를 쓰고, 주소는 AdrSrc mux 로 PC / Result 중 선택',
        'Memory 출력이 <b>IR</b>(IRWrite EN) 과 <b>MDR</b> 로 가고, Fetch 때 <b>OldPC ← PC</b> 도 함께 저장',
        'IR 의 19:15 → A1, 24:20 → A2, 11:7 → A3, IR → ImmGen',
        'RF 출력이 <b>A, B</b> 레지스터로 가고 B 는 memory 의 WD 로도 연결 (sw)',
        '<b>ALU 하나</b>로 PC+4 · OldPC+Imm · A op B 를 다 하므로 SrcA(PC/OldPC/A), SrcB(B/ImmExt/4) <b>3:1 mux</b>',
        'ALU 결과 → <b>ALUOut</b> 레지스터, Result mux (00 ALUOut / 01 MDR / 10 ALUResult)',
        'Result bus 가 <b>PC, Adr mux, RF WD3</b> 로 되돌아감',
        'PC 에 enable(<b>PCWrite</b>) 이 있음 (매 cycle 갱신하지 않으므로)',
      ],
    },
    {
      id: 'l5d2', src: 'p37',
      q: 'lw, sw, R-type, beq 를 처리하는 multicycle control 의 Complete FSM 상태도를 그리세요. (state 이름, 전이 조건, 각 state 의 control 출력)',
      svg: { w: 820, h: 530, s: [
        ['t', 330, 30, 'Reset', 'e', 'sm'], ['l', [335, 26, 368, 40], 1],
        ['c', 410, 55, 38, 'S0\nFetch'],
        ['l', [410, 93, 410, 132], 1],
        ['c', 410, 170, 38, 'S1\nDecode'],
        ['l', [380, 194, 190, 262], 1], ['t', 270, 222, 'lw / sw', 'm', 'sm'],
        ['l', [410, 208, 410, 262], 1], ['t', 418, 240, 'R-type', 's', 'sm'],
        ['l', [440, 194, 640, 262], 1], ['t', 560, 222, 'beq', 'm', 'sm'],
        ['c', 160, 290, 38, 'S2\nMemAdr'],
        ['c', 410, 300, 38, 'S6\nExecuteR'],
        ['c', 670, 290, 38, 'S8\nBEQ'],
        ['l', [140, 322, 95, 372], 1], ['t', 100, 342, 'lw', 'e', 'sm'],
        ['l', [180, 322, 225, 372], 1], ['t', 218, 342, 'sw', 's', 'sm'],
        ['c', 80, 400, 34, 'S3\nMemRead'], ['l', [80, 434, 80, 458], 1], ['c', 80, 490, 32, 'S4\nMemWB'], ['t', 118, 494, '→ S0', 's', 'sm'],
        ['c', 240, 400, 34, 'S5\nMemWrite'],
        ['l', [410, 338, 410, 368], 1],
        ['c', 410, 400, 32, 'S7\nALUWB'],
        ['t', 278, 404, '→ S0', 's', 'sm'],
        ['t', 446, 404, '→ S0', 's', 'sm'], ['t', 712, 294, '→ S0', 's', 'sm'],
      ] },
      html: `<table><tr><th>State</th><th>출력 (나열 안 한 write enable = 0, 나머지 = X)</th><th>동작</th></tr>
        <tr><td>S0 Fetch</td><td>AdrSrc=0, IRWrite, ALUSrcA=00, ALUSrcB=10, ALUOp=00, MemtoReg=10, PCUpdate</td><td>IR←Mem[PC], OldPC←PC, PC←PC+4</td></tr>
        <tr><td>S1 Decode</td><td>ALUSrcA=01, ALUSrcB=01, ALUOp=00</td><td>A←Reg[Rs1], B←Reg[Rs2], ALUOut←OldPC+Imm</td></tr>
        <tr><td>S2 MemAdr</td><td>ALUSrcA=10, ALUSrcB=01, ALUOp=00</td><td>ALUOut←A+Imm</td></tr>
        <tr><td>S3 MemRead</td><td>MemtoReg=00, AdrSrc=1</td><td>MDR←Mem[ALUOut]</td></tr>
        <tr><td>S4 MemWB</td><td>MemtoReg=01, RegWrite</td><td>Reg[Rd]←MDR</td></tr>
        <tr><td>S5 MemWrite</td><td>MemtoReg=00, AdrSrc=1, MemWrite</td><td>Mem[ALUOut]←B</td></tr>
        <tr><td>S6 ExecuteR</td><td>ALUSrcA=10, ALUSrcB=00, ALUOp=10</td><td>ALUOut←A op B</td></tr>
        <tr><td>S7 ALUWB</td><td>MemtoReg=00, RegWrite</td><td>Reg[Rd]←ALUOut</td></tr>
        <tr><td>S8 BEQ</td><td>ALUSrcA=10, ALUSrcB=00, ALUOp=01, MemtoReg=00, Branch</td><td>if (A=B) PC←ALUOut</td></tr></table>`,
      chk: [
        'Reset → S0 Fetch → S1 Decode 는 <b>모든 명령어 공통</b>',
        'S1 에서 op 로 분기: lw/sw → S2, R-type(0110011) → S6, beq(1100011) → S8',
        'S2 에서 lw → S3 → S4, sw → S5',
        'S4, S5, S7, S8 이 끝나면 <b>S0 으로 복귀</b>',
        'S1 Decode 에 <b>ALUSrcA=01, ALUSrcB=01</b> (beq target 미리 계산)',
        'S8 에서 <b>ALUOp=01(sub), Branch, MemtoReg=00</b> → Zero 면 PC←ALUOut',
      ],
    },
    {
      id: 'l5d3', src: 'p9',
      q: 'Multicycle 에서 PC 의 enable 신호 PCWrite 를 만드는 회로를 게이트로 그리세요. (입력: PCUpdate, Branch, Zero)',
      svg: { w: 520, h: 190, s: [
        ['t', 90, 64, 'Branch', 'e'], ['t', 90, 94, 'Zero', 'e'],
        ['l', [96, 60, 150, 60]], ['l', [96, 90, 150, 90]],
        ['g', 'and', 150, 50, 50],
        ['l', [195, 75, 260, 75, 260, 90, 278, 90]],
        ['t', 90, 134, 'PCUpdate', 'e'], ['l', [96, 130, 260, 130, 260, 116, 280, 116]],
        ['g', 'or', 276, 78, 50],
        ['l', [321, 103, 390, 103], 1], ['t', 395, 107, 'PCWrite → PC 의 EN', 's'],
        ['t', 170, 30, 'beq 의 EXE(S8)', 'm', 'sm'], ['t', 160, 160, 'Fetch(S0) 에서 1', 'm', 'sm'],
      ] },
      chk: [
        'Branch 와 Zero 를 <b>AND</b> (beq 이고 A−B=0 일 때)',
        '그 결과를 PCUpdate 와 <b>OR</b> → PCWrite',
        'PCWrite 가 PC 레지스터의 <b>EN</b> 으로 들어감',
        '이유: 보통 PC 는 Fetch 에서 갱신되지만 beq 는 비교 결과가 나오는 EXE cycle 에서 갱신해야 함',
      ],
    },
    {
      id: 'l5d4', src: 'p38',
      q: 'Multicycle 의 FSM controller 를 구현 구조로 그리세요. (state register 와 combinational control logic, 입력·출력 표시)',
      svg: { w: 640, h: 275, s: [
        ['b', 230, 50, 180, 140, 'Combinational\nControl Logic'],
        ['t', 120, 94, 'Op (6:0)', 'e'], ['l', [126, 90, 230, 90], 1],
        ['b', 260, 210, 120, 36, 'State register'], ['t', 320, 264, 'clk', 'm', 'sm'],
        ['l', [260, 228, 200, 228, 200, 150, 230, 150], 1], ['t', 196, 190, 'current\nstate', 'e', 'sm'],
        ['l', [320, 190, 320, 210], 1], ['t', 328, 204, 'next state', 's', 'sm'],
        ['l', [410, 70, 470, 70], 1], ['l', [410, 90, 470, 90], 1], ['l', [410, 110, 470, 110], 1], ['l', [410, 130, 470, 130], 1],
        ['t', 476, 74, 'RegWrite, MemWrite, IRWrite', 's', 'sm'], ['t', 476, 94, 'PCUpdate, Branch, AdrSrc', 's', 'sm'],
        ['t', 476, 114, 'ALUSrcA, ALUSrcB, ALUOp', 's', 'sm'], ['t', 476, 134, 'MemtoReg', 's', 'sm'],
      ] },
      chk: [
        '<b>State register</b> (clk) 가 현재 state 를 저장',
        'Combinational logic 입력 = <b>Op + current state</b>',
        '출력 = <b>next state</b> (state register 로) + <b>control 신호들</b>',
        '설계 순서: state diagram → state transition/output table → 논리식',
      ],
    },
  ],

  essay: [
    { id: 'l5e1', src: 'p2–p3, p39',
      q: 'Single-cycle 구현의 단점을 쓰고, multicycle 이 이를 어떻게 개선하는지 성능과 비용(HW) 측면에서 설명하세요.',
      a: `<ul><li>Single-cycle: 구조는 단순하지만 cycle time 이 가장 느린 명령어(lw)로 제한됨 → R-type, beq 도 lw 길이의 clock 을 써서 시간 낭비.</li>
        <li>Single-cycle 은 한 cycle 에 같은 장치를 두 번 쓸 수 없어 <b>기능 장치가 중복</b>됨 (instr/data memory 분리, adder 3개) → 비용 증가.</li>
        <li>Multicycle 은 명령어를 Fetch / Decode / Execute / Memory / Write-back 의 짧은 step 으로 나누고 <b>1 step = 1 clock</b> → cycle time 이 짧아짐.</li>
        <li>짧은 명령어는 적은 step 으로 일찍 끝남 (beq 3, R-type·sw 4, lw 5) → 남는 시간을 쉬지 않고 바로 다음 명령어 시작.</li>
        <li>각 장치를 cycle 마다 한 번씩 <b>재사용</b> → unified memory 하나, ALU 하나로 줄여 면적(비용) 감소. 대신 cycle 간 값을 보관할 temporary register(IR, MDR, A, B, ALUOut, OldPC)와 mux, FSM control 이 필요.</li>
        <li>평균 CPI = 0.13×3 + 0.62×4 + 0.25×5 = 4.12 (&lt; 5) → multicycle clock 기준 single-cycle 은 CPI 5 와 같으므로 약 18% 개선.</li></ul>`,
      k: ['cycle time', 'lw', '중복', 'step', '재사용', 'unified memory', 'ALU', 'temporary register', 'CPI'] },
    { id: 'l5e2', src: 'p4, p13',
      q: 'Multicycle datapath 의 temporary register 들(IR, OldPC, MDR, A, B, ALUOut)의 역할을 설명하고, A·B·MDR·ALUOut 이 write enable 없이 매 cycle 덮어써져도 되는 이유를 쓰세요.',
      a: `<ul><li>각 clock cycle 끝의 값을 저장해서 다음 cycle 에 쓰기 위한 레지스터.</li>
        <li>IR, ALUOut, OldPC: 다음 cycle 에도 꼭 필요한 데이터를 보존 (<b>essential data preserving</b>). IR 은 명령어가 끝날 때까지 유지해야 하므로 IRWrite 로 Fetch 때만 씀.</li>
        <li>A, B, MDR: 주로 cycle 사이 경계를 분명히 하는 <b>cycle boundary register</b>.</li>
        <li>IR 이 변하지 않으므로 RF 는 Reg[Rs1], Reg[Rs2] 를 계속 같은 값으로 출력 → A, B 는 매 cycle 다시 써도 EXE 까지 같은 값 유지.</li>
        <li>ALUOut 은 memory access 가 끝난 뒤에, MDR 은 write-back 이 끝난 뒤에 garbage 로 덮이므로 문제 없음.</li>
        <li>즉 temporary register 는 값을 <b>쓰는 cycle 이 끝날 때까지만</b> 살아 있으면 됨 → enable 불필요 (PC, IR 은 enable 필요).</li></ul>`,
      k: ['essential', 'cycle boundary', 'IR', 'IRWrite', 'enable', 'clock', '덮어'] },
    { id: 'l5e3', src: 'p4, p8, p33–p34',
      q: 'Multicycle 에서 beq 를 처리할 때 branch target address 를 Decode 단계에서 계산하는 이유와, 이때 PC 가 아니라 OldPC 를 써야 하는 이유를 설명하세요.',
      a: `<ul><li>beq 는 target 주소(PC+imm)와 조건(rs1 − rs2)을 모두 계산해야 하는데 ALU 는 하나뿐.</li>
        <li>Fetch 에서는 ALU 로 PC+4 를 계산 (조건이 안 맞으면 PC+4 로 가야 하므로 필요). Decode 에서는 ALU 가 <b>놀고 있으므로</b> 이때 미리 ALUOut ← OldPC + ImmExt 계산.</li>
        <li>Execute(S8 BEQ) 에서 ALU 로 A−B 를 계산하고, Zero 이면 PC ← ALUOut.</li>
        <li>Fetch 에서 이미 PC ← PC+4 로 갱신되었으므로 현재 명령어 주소는 PC 에 없음 → Fetch 때 IR 과 함께 저장해 둔 <b>OldPC</b> 를 사용해야 함.</li>
        <li>(ImmGen 이 SB-type 은 &lt;&lt;1 까지 해서 내보낸다고 가정)</li></ul>`,
      k: ['Decode', 'ALU', 'PC+4', 'OldPC', 'ALUOut', 'Zero', 'Fetch'] },
    { id: 'l5e4', src: 'p4, p7, p9',
      q: 'Single-cycle 에는 없던 PCWrite 신호가 multicycle 에서 필요한 이유와, PCWrite 를 만드는 방법을 설명하세요.',
      a: `<ul><li>Single-cycle 은 매 cycle 한 명령어가 끝나므로 PC 를 매 cycle 갱신 → enable 불필요.</li>
        <li>Multicycle 은 한 명령어가 여러 cycle 이므로 <b>모든 cycle 에 PC 가 갱신되면 안 됨</b> → PC write 를 제어할 신호 필요.</li>
        <li>보통 Fetch(S0) 에서 PCUpdate=1 로 PC ← PC+4.</li>
        <li>beq 는 비교 결과가 나오는 EXE(S8) 에서 갱신해야 하므로 Branch · Zero 를 만들고, PCWrite = PCUpdate + Branch·Zero 로 OR.</li></ul>`,
      k: ['매 cycle', 'enable', 'PCUpdate', 'Branch', 'Zero', 'OR', 'Fetch'] },
    { id: 'l5e5', src: 'p5, p38',
      q: 'Multicycle control 을 FSM 으로 구현하는 방법을 설명하세요. (state, next state, output 이 각각 무엇으로 결정되는지 포함)',
      a: `<ul><li>Control step 을 FSM 으로 순서화: Fetch, Decode, Execute, Memory, Write-back state 와 명령어별 분기.</li>
        <li>State 는 binary encoding 되어 <b>state register</b> 에 저장, clock edge 마다 전이.</li>
        <li>Next state = f(current state, 현재 입력 op), control 출력 = f(current state) (Moore).</li>
        <li>구현: state register + combinational control logic. State diagram 에서 state transition / output table 을 만들고 논리식을 뽑음.</li>
        <li>FSM 을 깔끔히 하기 위해: state 에 안 적힌 write enable(RegWrite, MemWrite, IRWrite, PCUpdate, Branch)은 0, 나머지는 don't care.</li>
        <li>ALU Decoder 는 single-cycle 과 같은 것을 사용 (ALUOp + funct3/funct7 → ALUControl).</li></ul>`,
      k: ['state register', 'next state', 'current state', 'op', 'combinational', 'table', "don't care", 'ALU Decoder'] },
    { id: 'l5e6', src: 'p11–p31',
      q: 'lw x6, -4(x9) 가 multicycle 에서 실행될 때 각 state 에서 일어나는 datapath 동작(RTL)을 순서대로 쓰세요.',
      a: `<ul><li>S0 Fetch: IR ← Mem[PC], OldPC ← PC, PC ← PC+4</li>
        <li>S1 Decode: A ← Reg[Rs1](x9), ImmExt ← ImmGen(IR)</li>
        <li>S2 MemAdr: ALUOut ← A + ImmExt (x9 − 4)</li>
        <li>S3 MemRead: MDR ← Mem[ALUOut] (AdrSrc = 1)</li>
        <li>S4 MemWB: Reg[Rd](x6) ← MDR (MemtoReg = 01, RegWrite)</li>
        <li>총 5 cycle (IF-ID-ADR-MEM-WB)</li></ul>`,
      k: ['IR', 'PC+4', 'ImmExt', 'ALUOut', 'MDR', 'AdrSrc', 'RegWrite'] },
  ],
});
