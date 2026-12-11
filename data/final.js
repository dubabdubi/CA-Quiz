// 최종본: 강의를 넘나드는 문제 + Lec5~7 에서 무작위로 뽑은 문제 (app.js 의 PICK 개수)
(window.QUIZ = window.QUIZ || []).push({
  id: 'final',
  title: '최종 모의고사',
  mix: true,

  concept: [
    { id: 'fc1', t: 'multi', src: 'Lec5–6', q: 'lw 명령어 하나의 실행에 걸리는 clock cycle 수 (각 구조의 기본 설명 기준)',
      f: [{ l: 'Single-cycle', a: ['1'] }, { l: 'Multicycle', a: ['5'] }, { l: '5-stage pipeline (latency)', a: ['5'] }],
      e: 'pipeline 도 한 명령어의 latency 는 5 cycle 이지만, 겹쳐 실행해서 CPI 가 1 에 가까워진다.' },
    { id: 'fc2', t: 'ox', src: 'Lec5 p4 · Lec6 p20', q: 'Multicycle 은 unified memory 하나로 동작할 수 있지만, 같은 구조를 pipeline 에 쓰면 structural hazard 가 생긴다.', a: 'O',
      e: 'Multicycle 은 한 cycle 에 memory 를 한 번만 쓰지만, pipeline 은 IF 와 MEM 이 같은 cycle 에 memory 를 쓴다 → I/D memory(I-cache/D-cache) 분리.' },
    { id: 'fc3', t: 'multi', src: 'Lec6 p28 · Lec7 p49, p73', q: '과거 기록으로 미래를 예측하는 ergodicity 를 쓰는 기법을 쓰세요.',
      f: [{ l: 'branch 쪽 (Lec6)', a: ['dynamic branch prediction', 'dynamic prediction', 'branch prediction', 'branch history table', 'BHT', '2-bit predictor'] }, { l: 'replacement 쪽 (Lec7)', a: ['LRU'] }] },
  ],

  circuit: [],

  essay: [
    { id: 'fe1', src: 'Lec5–6, Lec1',
      q: 'CPU Execution Time = Instruction Count × CPI × Cycle Time 관점에서 single-cycle, multicycle, pipeline 을 비교하세요.',
      a: `<ul><li>Single-cycle: CPI = 1 이지만 cycle time 이 가장 느린 명령어(lw)로 길어짐. 기능 장치 중복.</li>
        <li>Multicycle: 명령어를 짧은 step 으로 나눠 cycle time 을 줄이고 HW 를 공유 (unified memory, ALU 하나, FSM controller). CPI 는 3~5 (평균 4.12) 로 커지지만 짧은 명령어는 일찍 끝나 낭비가 줄어듦.</li>
        <li>Pipeline: HW 를 독립 stage 로 나누고 겹쳐 실행 → cycle time 은 stage 길이, CPI → 1 → throughput 증가. 대신 hazard 해결 필요 (분리된 자원 / forwarding / branch prediction), latency 는 줄지 않음.</li>
        <li>Instruction count 는 ISA 가 같으므로 세 구조에서 같음.</li></ul>`,
      k: ['CPI', 'cycle time', 'Instruction Count', 'lw', '공유', 'FSM', 'throughput', 'hazard', 'latency'] },
    { id: 'fe2', src: 'Lec6 p20 · Lec7 p26, p39, p59, p62',
      q: 'Pipeline 안에 L1 cache 가 들어가는 모습을 설명하세요. (I-cache/D-cache 를 나누는 이유, cache miss 시 pipeline 동작, L1 hit time 이 중요한 이유)',
      a: `<ul><li>IF 는 I-cache, MEM 은 D-cache 를 사용 → 같은 cycle 에 둘 다 접근해도 structural hazard 없음. miss 시 L2 (또는 main memory) 에서 block 을 가져옴.</li>
        <li>Cache miss 시: pipeline 을 stall 하고 하위 계층에서 block 을 가져와 valid bit 와 tag 를 설정. I-cache miss 면 instruction fetch 재시작, D-cache miss 면 data access 를 마저 완료.</li>
        <li>L1 hit time 은 pipeline 의 clock cycle 에 영향 → L1 은 작고 단순하게 (32~64KB). 고속 clock 에서는 L1 access 자체를 pipeline 해서 (예: Power7 3-cycle) 1 access/cycle throughput 유지.</li>
        <li>Cache miss 같은 stall 은 compile 시 예측할 수 없어서 dynamic scheduling 의 이유가 됨.</li></ul>`,
      k: ['I-cache', 'D-cache', 'structural', 'stall', 'block', 'restart', 'hit time', 'clock', 'L2'] },
    { id: 'fe3', src: 'Lec5 p5, p38 · Lec7 p67',
      q: 'Multicycle control 과 cache controller 는 모두 FSM 으로 설계합니다. 두 FSM 의 state 와 전이 조건을 비교하고, FSM 을 실제 회로로 만드는 방법을 설명하세요.',
      a: `<ul><li>Multicycle: Fetch → Decode 후 op 에 따라 MemAdr / ExecuteR / BEQ 로 분기, 각 명령어의 마지막 state 후 Fetch 로 복귀. 전이 입력은 op, 출력은 datapath control 신호.</li>
        <li>Cache controller: Idle → Compare Tag (valid CPU request), hit 이면 Idle, miss & clean 이면 Allocate, miss & dirty 면 Write-Back → Allocate → Compare Tag. 전이 입력은 CPU valid, hit, dirty, memory ready.</li>
        <li>회로화: state 를 binary encoding 해서 state register 에 저장, state diagram 에서 state transition / output table (진리표) 을 만들고 next state 와 출력 논리식을 뽑아 combinational logic 으로 구현.</li></ul>`,
      k: ['state', 'op', 'Compare Tag', 'Allocate', 'Write-Back', 'memory ready', 'state register', 'table', 'combinational'] },
    { id: 'fe4', src: 'Lec6 · Lec7',
      q: 'Pipeline 의 stall 원인과 memory system 의 miss 를 연결해 설명하세요: load-use hazard, branch misprediction, cache miss, TLB miss, page fault 가 각각 누구에 의해, 어떻게 처리되는지 비교하세요.',
      a: `<ul><li>Load-use hazard: hazard detection unit(HW) 이 ID 에서 검출, PC/IF-ID 유지 + ID/EX control 0 으로 1 cycle bubble, 이후 forwarding.</li>
        <li>Branch misprediction: HW 가 예측 (not taken 또는 dynamic predictor), 틀리면 잘못 가져온 명령어를 flush (control 0) 하고 예측을 갱신.</li>
        <li>Cache miss: cache controller(HW) 가 pipeline 을 stall 하고 하위 계층에서 block 을 가져옴 (dirty 면 write back 먼저).</li>
        <li>TLB miss: CPU HW 의 page table walker 가 memory 의 PTE 를 가져와 TLB refill 후 재시도.</li>
        <li>Page fault: 수백만 cycle 이라 OS 가 처리 — disk 에서 page 를 읽고 page table 갱신, stale TLB entry invalidate, faulting 명령어 재시작.</li></ul>`,
      k: ['hazard detection', 'bubble', 'flush', 'stall', 'cache controller', 'page table walker', 'refill', 'OS', 'restart'] },
  ],
});
