// ============================================================
// solver.js — 计组 4 合 1 零基础交互演算器
// 1) 原/反/补/移码与双符号位加减溢出
// 2) IEEE 754 单精度 (32位) 浮点数双向步步拆解
// 3) Cache 地址拆分、总容量与平均访存时间
// 4) CPU 性能 (CPI/MIPS/加速比) & 存储器字位扩展芯片计算
// ============================================================

function padBin(num, width) {
  let s = (num >>> 0).toString(2);
  if (s.length > width) s = s.slice(s.length - width);
  return s.padStart(width, "0");
}

function group4(binStr) {
  const pad = (4 - (binStr.length % 4)) % 4;
  const full = "0".repeat(pad) + binStr;
  return full.replace(/(.{4})(?=.)/g, "$1 ").trim();
}

function binToHex(binStr) {
  const pad = (4 - (binStr.length % 4)) % 4;
  const full = "0".repeat(pad) + binStr;
  let out = "";
  for (let i = 0; i < full.length; i += 4) {
    out += parseInt(full.slice(i, i + 4), 2).toString(16).toUpperCase();
  }
  return out;
}

function invertBits(binStr) {
  return [...binStr].map(c => (c === "0" ? "1" : "0")).join("");
}

function isPow2(n) {
  return Number.isInteger(n) && n > 0 && (n & (n - 1)) === 0;
}

function log2Exact(n) {
  return Math.round(Math.log2(n));
}

// ============================================================
// 1. 原码 / 反码 / 补码 / 移码 & 双符号位 ALU 溢出演算
// ============================================================
function solveSignedEncoding(xInput, bits) {
  const n = bits === 16 ? 16 : 8;
  const x = Math.trunc(Number(xInput));
  if (!Number.isFinite(x)) return { error: "请输入有效的十进制整数。" };

  const minComp = -(1 << (n - 1));
  const maxComp = (1 << (n - 1)) - 1;
  const minSignMag = -(maxComp);
  const bias = 1 << (n - 1);
  const modN = 1 << n;

  if (x < minComp || x > maxComp) {
    return {
      error: `${n} 位有符号整数补码范围为 ${minComp} ~ +${maxComp}，输入值 ${x} 超出范围！`
    };
  }

  let yuan, fan, bu, yi;
  let steps = [];

  if (x === minComp) {
    yuan = "超出原码范围（无原码）";
    fan = "超出反码范围（无反码）";
    bu = "1" + "0".repeat(n - 1);
    yi = "0".repeat(n);
    steps.push(`特殊边界值：${x} = −2^(${n - 1})，原码与反码最小仅到 ${minSignMag}，故无法表示。`);
    steps.push(`补码把原码里多余的“−0”编码 1${"0".repeat(n - 1)} 专门分配给 ${x}，因此补码 = ${group4(bu)}（${binToHex(bu)}H）。`);
    steps.push(`移码（偏置 ${bias}）= 真值 + ${bias} = ${x + bias} = ${group4(yi)}（等价于补码符号位取反）。`);
  } else if (x > 0) {
    const binVal = padBin(x, n);
    yuan = binVal;
    fan = binVal;
    bu = binVal;
    yi = "1" + binVal.slice(1);
    steps.push(`正数 +${x} 的绝对值写成 ${n} 位二进制：${group4(binVal)}。`);
    steps.push(`口诀“正数三码合一”：原码 = 反码 = 补码 = ${group4(binVal)}（${binToHex(binVal)}H）。`);
    steps.push(`移码（偏置 ${bias}）= ${x} + ${bias} = ${x + bias} → ${group4(yi)}（补码符号位取反）。`);
  } else if (x === 0) {
    yuan = `+0: ${"0".repeat(n)} / −0: 1${"0".repeat(n - 1)}`;
    fan = `+0: ${"0".repeat(n)} / −0: ${"1".repeat(n)}`;
    bu = "0".repeat(n);
    yi = "1" + "0".repeat(n - 1);
    steps.push(`0 在原码和反码中有“+0”和“−0”两种编码；在补码和移码中表示唯一！`);
    steps.push(`补码 [0]补 = ${group4(bu)}（${binToHex(bu)}H）；移码 [0]移 = 0 + ${bias} = ${group4(yi)}（${binToHex(yi)}H）。`);
  } else {
    const absX = -x;
    const absBin = padBin(absX, n - 1);
    yuan = "1" + absBin;
    fan = "1" + invertBits(absBin);
    bu = padBin((modN + x) % modN, n);
    yi = padBin(x + bias, n);
    steps.push(`① 先写绝对值 |${x}| = ${absX} 的 ${n - 1} 位二进制：${absBin}，最高位补符号位 1 得原码：${group4(yuan)}（${binToHex(yuan)}H）。`);
    steps.push(`② 负数反码：符号位 1 不变，数值位逐位取反 → ${group4(fan)}（${binToHex(fan)}H）。`);
    steps.push(`③ 负数补码：反码末位加 1 → ${group4(bu)}（${binToHex(bu)}H）。逆向速算验算：无符号值 ${modN + x} − ${modN} = ${x}。`);
    steps.push(`④ 移码（偏置 ${bias}）：真值 + ${bias} = ${x + bias} → ${group4(yi)}（${binToHex(yi)}H），恰好与补码仅最高位相反。`);
  }

  return {
    n, x, minComp, maxComp, minSignMag, bias,
    yuan, fan, bu, yi,
    buHex: binToHex(bu),
    yiHex: binToHex(yi),
    steps
  };
}

function solveDoubleSignAlu(aInput, bInput, op, bits) {
  const n = bits === 16 ? 16 : 8;
  const a = Math.trunc(Number(aInput));
  const b = Math.trunc(Number(bInput));
  const minComp = -(1 << (n - 1));
  const maxComp = (1 << (n - 1)) - 1;

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return { error: "请输入有效的操作数 A 和 B。" };
  }
  if (a < minComp || a > maxComp || b < minComp || b > maxComp) {
    return { error: `操作数必须在 ${n} 位补码范围 [${minComp}, ${maxComp}] 内。` };
  }

  const modN = 1 << n;
  const modD = 1 << (n + 1); // n+1 bits: 2 sign bits + (n-1) value bits
  const aDoubleNum = ((a % modD) + modD) % modD;
  const bDoubleNum = ((b % modD) + modD) % modD;
  const negBDoubleNum = (((-b) % modD) + modD) % modD;

  const operand2Double = op === "sub" ? negBDoubleNum : bDoubleNum;
  const rawDoubleSum = aDoubleNum + operand2Double;
  const sumDoubleNum = rawDoubleSum % modD;

  const aDoubleBin = padBin(aDoubleNum, n + 1);
  const bDoubleBin = padBin(bDoubleNum, n + 1);
  const op2DoubleBin = padBin(operand2Double, n + 1);
  const sumDoubleBin = padBin(sumDoubleNum, n + 1);

  const s1 = sumDoubleBin[0];
  const s2 = sumDoubleBin[1];
  const signPair = s1 + s2;

  let overflowType = "无溢出";
  let OF = 0;
  if (signPair === "01") {
    overflowType = "正溢出（上溢）";
    OF = 1;
  } else if (signPair === "10") {
    overflowType = "负溢出（下溢）";
    OF = 1;
  } else if (signPair === "00") {
    overflowType = "正常正数（无溢出）";
  } else {
    overflowType = "正常负数（无溢出）";
  }

  // n-bit hardware result & flags
  const uA = ((a % modN) + modN) % modN;
  const uB = ((b % modN) + modN) % modN;
  let uRes, CF;
  if (op === "sub") {
    uRes = (uA - uB + modN) % modN;
    CF = uA < uB ? 1 : 0; // x86 borrow flag: 1 if unsigned borrow occurs
  } else {
    uRes = (uA + uB) % modN;
    CF = (uA + uB) >= modN ? 1 : 0;
  }
  const nBitBin = padBin(uRes, n);
  const nBitHex = binToHex(nBitBin);
  const ZF = uRes === 0 ? 1 : 0;
  const SF = Number(nBitBin[0]);
  const trueMathVal = op === "sub" ? a - b : a + b;
  const truncatedSigned = uRes >= (1 << (n - 1)) ? uRes - modN : uRes;

  return {
    n, a, b, op, trueMathVal, truncatedSigned,
    aDoubleBin, bDoubleBin, op2DoubleBin, sumDoubleBin,
    signPair, overflowType,
    nBitBin, nBitHex,
    flags: { CF, OF, ZF, SF }
  };
}

// ============================================================
// 2. IEEE 754 单精度 (32位) 浮点数双向步步拆解
// ============================================================
function decimalToIeee754(valInput) {
  const num = Number(valInput);
  if (Number.isNaN(num)) return { error: "请输入合法数字（例如 -13.625、0.75、12.5）。" };

  const buf = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setFloat32(0, num, false); // big-endian
  const u32 = view.getUint32(0, false);
  const bin32 = padBin(u32, 32);
  const hex8 = binToHex(bin32);
  const exactStored = view.getFloat32(0, false);

  const S = bin32[0];
  const E_bin = bin32.slice(1, 9);
  const M_bin = bin32.slice(9, 32);
  const E = parseInt(E_bin, 2);

  const steps = [];
  let kind = "规格化数";

  if (E === 255) {
    kind = parseInt(M_bin, 2) === 0 ? (S === "1" ? "负无穷 (−∞)" : "正无穷 (+∞)") : "NaN（非数）";
    steps.push(`特殊值：阶码 E = 255（全 1），判定为 ${kind}。`);
  } else if (E === 0 && parseInt(M_bin, 2) === 0) {
    kind = S === "1" ? "负零 (−0.0)" : "正零 (+0.0)";
    steps.push(`数值为 0：S = ${S}，阶码 E = 00000000，尾数 M = 全 0 → ${hex8}H。`);
  } else if (E === 0) {
    kind = "非规格化数";
    steps.push(`绝对值小于 2^(−126)，进入非规格化区间：E = 0，公式为 (−1)^${S} × 0.M × 2^(−126)。`);
  } else {
    const absVal = Math.abs(exactStored);
    const intPart = Math.floor(absVal);
    let fracPart = absVal - intPart;
    const intBin = intPart.toString(2);

    // Convert fraction up to 26 binary digits for pedagogical display
    let fracBin = "";
    let f = fracPart;
    for (let i = 0; i < 26 && f > 0; i++) {
      f *= 2;
      if (f >= 1) {
        fracBin += "1";
        f -= 1;
      } else {
        fracBin += "0";
      }
    }
    const rawBin = fracBin ? `${intBin}.${fracBin}` : intBin;
    const e = E - 127;
    const trimmedM = M_bin.replace(/0+$/, "") || "0";

    steps.push(`① 判定符号位 S：真值 ${num < 0 || Object.is(num, -0) ? "为负 → S = 1" : "为非负 → S = 0"}。`);
    steps.push(`② 绝对值转二进制：整数 ${intPart} = ${intBin}₂${fracBin ? `，小数部分 = 0.${fracBin}₂` : ""} → 合并为 ${rawBin}₂。`);
    steps.push(`③ 规格化（小数点移到首个 1 之后）：1.${trimmedM}₂ × 2^(${e})，隐含首位的 “1.” 不存入尾数。`);
    steps.push(`④ 计算移码阶码 E（偏置 127）：E = e + 127 = ${e} + 127 = ${E} = ${E_bin}₂。`);
    steps.push(`⑤ 拼装 32 位 [S(1) | E(8) | M(23)]：${S} | ${E_bin} | ${M_bin} → 每 4 位转十六进制 = ${hex8}H。`);
  }

  return {
    input: num,
    exactStored,
    kind,
    S, E, E_bin, e: E === 0 ? -126 : E - 127, M_bin,
    bin32, hex8,
    steps
  };
}

function ieee754ToDecimal(hexInput) {
  const clean = String(hexInput).trim().replace(/^0x/i, "").replace(/H$/i, "").replace(/\s+/g, "").toUpperCase();
  if (!/^[0-9A-F]{1,8}$/.test(clean)) {
    return { error: "请输入合法的 8 位十六进制数（如 41480000 或 C15A0000）。" };
  }
  const hex8 = clean.padStart(8, "0");
  const u32 = parseInt(hex8, 16) >>> 0;
  const buf = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setUint32(0, u32, false);
  const value = view.getFloat32(0, false);

  const bin32 = padBin(u32, 32);
  const S = bin32[0];
  const E_bin = bin32.slice(1, 9);
  const M_bin = bin32.slice(9, 32);
  const E = parseInt(E_bin, 2);
  const M_int = parseInt(M_bin, 2);

  const steps = [];
  let kind = "规格化数";
  steps.push(`① 十六进制 ${hex8}H 展开为 32 位二进制：${group4(bin32)}。`);
  steps.push(`② 按 1 + 8 + 23 切分：S = ${S}（${S === "1" ? "负号 −" : "正号 +"}），E = ${E_bin}₂ = ${E}，M = ${M_bin}。`);

  if (E === 255) {
    kind = M_int === 0 ? (S === "1" ? "−∞" : "+∞") : "NaN";
    steps.push(`③ E = 255（全 1）：${M_int === 0 ? "M 全 0 → 无穷大 " + kind : "M 非 0 → NaN（非数）"}。`);
  } else if (E === 0 && M_int === 0) {
    kind = S === "1" ? "−0" : "+0";
    steps.push(`③ E = 0 且 M = 0 → 机器零（${kind}）。`);
  } else if (E === 0) {
    kind = "非规格化数";
    steps.push(`③ E = 0 且 M ≠ 0 → 非规格化数，真值 = (−1)^${S} × 0.${M_bin.replace(/0+$/, "")}₂ × 2^(−126) ≈ ${value}。`);
  } else {
    const e = E - 127;
    const trimmedM = M_bin.replace(/0+$/, "") || "0";
    // Compute exact significand sum
    let fracTerms = [];
    let sigVal = 1;
    for (let i = 0; i < M_bin.length; i++) {
      if (M_bin[i] === "1") {
        sigVal += Math.pow(2, -(i + 1));
        fracTerms.push(`2^(−${i + 1})`);
      }
    }
    const sigDesc = fracTerms.length ? `1 + ${fracTerms.join(" + ")} = ${sigVal}` : "1";
    steps.push(`③ 真实阶码 e = E − 127 = ${E} − 127 = ${e}。`);
    steps.push(`④ 补回隐含前导 1 得尾数 1.${trimmedM}₂ = ${sigDesc}。`);
    steps.push(`⑤ 还原真值 = ${S === "1" ? "−" : "+"}(${sigVal}) × 2^(${e}) = ${value}。`);
  }

  return {
    hex8, bin32, S, E, E_bin, e: E === 0 ? -126 : E - 127, M_bin,
    value, kind, steps
  };
}

// ============================================================
// 3. Cache 地址拆分、总容量与平均访存时间
// ============================================================
function solveCache(cfg) {
  const unitMul = { B: 1, KB: 1024, MB: 1024 * 1024, GB: 1024 * 1024 * 1024 };
  const memBytes = Number(cfg.memVal) * (unitMul[cfg.memUnit] || 1);
  const cacheBytes = Number(cfg.cacheVal) * (unitMul[cfg.cacheUnit] || 1);
  const blockBytes = Number(cfg.blockBytes);
  const mapType = cfg.mapType || "direct";
  const writePolicy = cfg.writePolicy || "wt";

  if (!isPow2(memBytes) || !isPow2(cacheBytes) || !isPow2(blockBytes)) {
    return { error: "主存容量、Cache 数据区容量和块大小必须都是 2 的整数次幂！" };
  }
  if (blockBytes > cacheBytes) {
    return { error: "块大小不能大于 Cache 数据区总容量！" };
  }
  if (cacheBytes > memBytes) {
    return { error: "Cache 容量不能大于主存容量！" };
  }

  const m = log2Exact(memBytes);
  const b = log2Exact(blockBytes);
  const lines = cacheBytes / blockBytes;

  let E = 1;
  if (mapType === "direct") E = 1;
  else if (mapType === "full") E = lines;
  else {
    E = Number(cfg.ways);
    if (!isPow2(E) || E > lines) {
      return { error: `组相联路数 k 必须是 2 的幂且不超过总行数 ${lines}！` };
    }
  }

  const sets = lines / E;
  const s = log2Exact(sets);
  const t = m - s - b;
  if (t < 0) return { error: "地址位数不足以分配 Tag，请检查主存容量与 Cache 参数。" };

  const validBits = 1;
  const dirtyBits = writePolicy === "wb" ? 1 : 0;
  const lruBits = E > 1 ? log2Exact(E) : 0;

  const dataBitsPerLine = blockBytes * 8;
  const basicBitsPerLine = dataBitsPerLine + t + validBits;
  const basicTotalBits = lines * basicBitsPerLine;
  const basicTotalBytes = basicTotalBits / 8;

  const fullBitsPerLine = dataBitsPerLine + t + validBits + dirtyBits + lruBits;
  const fullTotalBits = lines * fullBitsPerLine;
  const fullTotalBytes = fullTotalBits / 8;

  // Concrete address parsing
  let addrDetail = null;
  if (cfg.addrInput !== undefined && String(cfg.addrInput).trim() !== "") {
    const raw = String(cfg.addrInput).trim();
    let addrVal = NaN;
    if (/^0x/i.test(raw)) addrVal = parseInt(raw, 16);
    else if (/H$/i.test(raw)) addrVal = parseInt(raw.slice(0, -1), 16);
    else addrVal = parseInt(raw, 10);

    if (Number.isFinite(addrVal) && addrVal >= 0 && addrVal < memBytes) {
      const blockNo = Math.floor(addrVal / blockBytes);
      const offset = addrVal % blockBytes;
      const setIdx = sets > 1 ? blockNo % sets : 0;
      const tagVal = Math.floor(blockNo / sets);
      addrDetail = {
        raw, addrVal,
        addrHex: addrVal.toString(16).toUpperCase() + "H",
        blockNo, offset, setIdx, tagVal,
        tagHex: tagVal.toString(16).toUpperCase() + "H"
      };
    }
  }

  // AMAT calculation
  const H = Math.min(1, Math.max(0, Number(cfg.hitRatePct) / 100));
  const tCache = Number(cfg.tCache);
  const tMem = Number(cfg.tMem);
  const amatSerial = tCache + (1 - H) * tMem;
  const amatParallel = H * tCache + (1 - H) * tMem;
  const efficiencySerial = tCache > 0 ? (tCache / amatSerial) * 100 : 0;

  return {
    m, t, s, b, lines, E, sets, mapType, writePolicy, blockBytes, cacheBytes, memBytes,
    validBits, dirtyBits, lruBits,
    basicBitsPerLine, basicTotalBits, basicTotalBytes,
    fullBitsPerLine, fullTotalBits, fullTotalBytes,
    addrDetail,
    amat: { H, tCache, tMem, amatSerial, amatParallel, efficiencySerial }
  };
}

// ============================================================
// 4A. CPU 性能 (CPI / MIPS / 执行时间 / 优化加速比)
// ============================================================
function solveCpuPerf(cfg) {
  const mhz = Number(cfg.mhz);
  const ic = Number(cfg.ic);
  const classes = cfg.classes; // [{name, pct, cpi}]
  const optIdx = Number(cfg.optIdx);
  const optFactor = Number(cfg.optFactor);

  if (!(mhz > 0) || !(ic > 0)) return { error: "主频与指令总数必须大于 0。" };
  const pctSum = classes.reduce((s, c) => s + Number(c.pct), 0);
  if (Math.abs(pctSum - 100) > 0.01) {
    return { error: `四类指令原始占比之和为 ${pctSum.toFixed(2)}%，必须等于 100%！` };
  }

  const rows = classes.map((c, idx) => {
    const oldCnt = ic * (Number(c.pct) / 100);
    const oldCyc = oldCnt * Number(c.cpi);
    const newCnt = idx === optIdx ? oldCnt * optFactor : oldCnt;
    const newCyc = newCnt * Number(c.cpi);
    return { name: c.name, pct: Number(c.pct), cpi: Number(c.cpi), oldCnt, oldCyc, newCnt, newCyc };
  });

  const oldIC = rows.reduce((s, r) => s + r.oldCnt, 0);
  const oldCycles = rows.reduce((s, r) => s + r.oldCyc, 0);
  const newIC = rows.reduce((s, r) => s + r.newCnt, 0);
  const newCycles = rows.reduce((s, r) => s + r.newCyc, 0);

  const oldCPI = oldCycles / oldIC;
  const newCPI = newCycles / newIC;
  const oldMIPS = mhz / oldCPI;
  const newMIPS = mhz / newCPI;
  const clockNs = 1000 / mhz;
  const oldTimeSec = oldCycles / (mhz * 1e6);
  const newTimeSec = newCycles / (mhz * 1e6);
  const speedup = oldTimeSec / newTimeSec;

  return {
    mhz, clockNs, rows,
    oldIC, oldCycles, oldCPI, oldMIPS, oldTimeSec,
    newIC, newCycles, newCPI, newMIPS, newTimeSec,
    speedup
  };
}

// ============================================================
// 4B. 存储器字/位扩展与片选地址范围
// ============================================================
function solveMemExpansion(cfg) {
  const twK = Number(cfg.targetWordsK);
  const tb = Number(cfg.targetBits);
  const cwK = Number(cfg.chipWordsK);
  const cb = Number(cfg.chipBits);
  const baseRaw = String(cfg.baseHex || "0x0").trim().replace(/^0x/i, "").replace(/H$/i, "");
  const baseAddr = parseInt(baseRaw || "0", 16);

  if (!(twK > 0 && tb > 0 && cwK > 0 && cb > 0)) {
    return { error: "容量和位宽参数必须为正数。" };
  }
  if (!Number.isFinite(baseAddr) || baseAddr < 0) {
    return { error: "请输入合法的十六进制起始基址（例如 0x0000）。" };
  }

  const bitExp = Math.ceil(tb / cb);
  const wordExp = Math.ceil(twK / cwK);
  const totalChips = bitExp * wordExp;

  const chipWords = cwK * 1024;
  const targetWords = twK * 1024;
  const inChipBits = Math.ceil(Math.log2(chipWords));
  const totalAddrBits = Math.ceil(Math.log2(targetWords));
  const csBits = Math.max(0, totalAddrBits - inChipBits);
  const hexDigits = Math.max(3, Math.ceil(totalAddrBits / 4));

  const groups = [];
  const maxShow = Math.min(wordExp, 16);
  for (let i = 0; i < maxShow; i++) {
    const start = baseAddr + i * chipWords;
    const end = start + chipWords - 1;
    groups.push({
      idx: i,
      csBin: csBits > 0 ? padBin(i, csBits) : "—",
      startHex: start.toString(16).toUpperCase().padStart(hexDigits, "0") + "H",
      endHex: end.toString(16).toUpperCase().padStart(hexDigits, "0") + "H",
      countHex: chipWords.toString(16).toUpperCase() + "H"
    });
  }

  return {
    twK, tb, cwK, cb, bitExp, wordExp, totalChips,
    inChipBits, totalAddrBits, csBits,
    inChipRange: `A${inChipBits - 1} ~ A0`,
    csRange: csBits > 0 ? `A${totalAddrBits - 1} ~ A${inChipBits}` : "无需片选译码线（仅1组）",
    groups,
    truncated: wordExp > maxShow
  };
}

// ============================================================
// DOM RENDERERS (Safe under Node vm testing when document is absent)
// ============================================================
function switchLabTab(tab) {
  document.querySelectorAll("[data-labtab]").forEach(b => b.classList.toggle("active", b.dataset.labtab === tab));
  document.querySelectorAll(".lab-panel").forEach(p => p.classList.remove("active"));
  const target = document.getElementById("lab-panel-" + tab);
  if (target) target.classList.add("active");
}

function loadBinPreset(bits, x, a, b, op) {
  document.getElementById("bin-bits").value = String(bits);
  document.getElementById("bin-x").value = String(x);
  document.getElementById("bin-a").value = String(a);
  document.getElementById("bin-b").value = String(b);
  document.getElementById("bin-op").value = op;
  runBinLab();
}

function runBinLab() {
  const bits = Number(document.getElementById("bin-bits").value);
  const x = document.getElementById("bin-x").value;
  const single = solveSignedEncoding(x, bits);
  const sOut = document.getElementById("bin-single-out");
  if (single.error) {
    sOut.innerHTML = `<div class="pitfall-box">❌ ${single.error}</div>`;
  } else {
    sOut.innerHTML = `
      <table class="nice-table">
        <tr><th>编码类型</th><th>${single.n} 位二进制结果</th><th>十六进制</th><th>典型用途</th></tr>
        <tr><td><b>原码</b> [X]<sub>原</sub></td><td><code>${single.yuan.includes("超") || single.yuan.includes("+0") ? single.yuan : group4(single.yuan)}</code></td><td>${single.yuan.length === single.n ? `<code>${binToHex(single.yuan)}H</code>` : "—"}</td><td>浮点尾数（原码表示）</td></tr>
        <tr><td><b>反码</b> [X]<sub>反</sub></td><td><code>${single.fan.includes("超") || single.fan.includes("+0") ? single.fan : group4(single.fan)}</code></td><td>${single.fan.length === single.n ? `<code>${binToHex(single.fan)}H</code>` : "—"}</td><td>原码转补码中间态</td></tr>
        <tr><td><b>补码</b> [X]<sub>补</sub></td><td><code>${group4(single.bu)}</code></td><td><code>${single.buHex}H</code></td><td>有符号整数运算（零唯一）</td></tr>
        <tr><td><b>移码</b> [X]<sub>移</sub>（偏置${single.bias}）</td><td><code>${group4(single.yi)}</code></td><td><code>${single.yiHex}H</code></td><td>浮点阶码（直接无符号比大小）</td></tr>
      </table>
      <div class="step-card">
        <div class="step-title">步步推演过程</div>
        ${single.steps.map(s => `<div>• ${s}</div>`).join("")}
      </div>
    `;
  }

  const a = document.getElementById("bin-a").value;
  const b = document.getElementById("bin-b").value;
  const op = document.getElementById("bin-op").value;
  const alu = solveDoubleSignAlu(a, b, op, bits);
  const aOut = document.getElementById("bin-alu-out");
  if (alu.error) {
    aOut.innerHTML = `<div class="pitfall-box">❌ ${alu.error}</div>`;
  } else {
    const badgeCls = alu.flags.OF ? "bad" : "good";
    aOut.innerHTML = `
      <div class="grid-4" style="margin-bottom:10px;">
        <div class="mini-box"><div class="mini-head">双符号位判决</div><span class="tag ${badgeCls}">${alu.signPair} → ${alu.overflowType}</span></div>
        <div class="mini-box"><div class="mini-head">${alu.n} 位截断结果</div><code>${group4(alu.nBitBin)}</code> (${alu.nBitHex}H)<br/><span class="muted">解释为有符号=${alu.truncatedSigned}</span></div>
        <div class="mini-box"><div class="mini-head">数学真实值</div><strong>${alu.a} ${alu.op === "sub" ? "−" : "+"} (${alu.b}) = ${alu.trueMathVal}</strong></div>
        <div class="mini-box"><div class="mini-head">四大标志位</div><code>OF=${alu.flags.OF}</code> <code>CF=${alu.flags.CF}</code> <code>ZF=${alu.flags.ZF}</code> <code>SF=${alu.flags.SF}</code></div>
      </div>
      <div class="step-card">
        <div class="step-title">变形补码（${alu.n + 1} 位：2 位符号 + ${alu.n - 1} 位数值）逐行竖式</div>
        <pre class="code-block"><code>  [A]补双 (${alu.a})   = ${alu.aDoubleBin.slice(0, 2)} ${group4(alu.aDoubleBin.slice(2))}
${alu.op === "sub" ? "+ [-B]补双 (" + (-alu.b) + ")" : "+ [B]补双 (" + alu.b + ") "} = ${alu.op2DoubleBin.slice(0, 2)} ${group4(alu.op2DoubleBin.slice(2))}
----------------------------------------------
  结果 [S]补双   = ${alu.sumDoubleBin.slice(0, 2)} ${group4(alu.sumDoubleBin.slice(2))}   ← 双符号位为 ${alu.signPair}（${alu.overflowType}）</code></pre>
        <div class="muted">口诀：<b>00 正常正、11 正常负、01 正溢出、10 负溢出</b>；且发生溢出时，第一符号位 <code>${alu.signPair[0]}</code> 仍代表数学真值的正确符号！</div>
      </div>
    `;
  }
}

function renderIeeeVisual(res, modeLabel) {
  if (res.error) {
    document.getElementById("ieee-out").innerHTML = `<div class="pitfall-box">❌ ${res.error}</div>`;
    return;
  }
  const bitsHtml =
    `<span class="bit-cell bit-s" title="符号位 S (bit 31)">${res.S}</span>` +
    [...res.E_bin].map((b, i) => `<span class="bit-cell bit-e" title="阶码 E (bit ${30 - i})">${b}</span>`).join("") +
    [...res.M_bin].map((b, i) => `<span class="bit-cell bit-m" title="尾数 M (bit ${22 - i})">${b}</span>`).join("");

  const valShown = res.value !== undefined ? res.value : res.exactStored;
  document.getElementById("ieee-out").innerHTML = `
    <div class="grid-4" style="margin-bottom:12px;">
      <div class="mini-box"><div class="mini-head">转换模式</div><span class="tag purple">${modeLabel}</span><br/><span class="muted">${res.kind}</span></div>
      <div class="mini-box"><div class="mini-head">32位十六进制</div><strong style="font-size:18px;color:var(--primary);">0x${res.hex8}</strong></div>
      <div class="mini-box"><div class="mini-head">十进制真值</div><strong style="font-size:18px;">${Object.is(valShown, -0) ? "-0" : valShown}</strong></div>
      <div class="mini-box"><div class="mini-head">三字段概览</div>S=<code>${res.S}</code> · E=<code>${res.E}</code>(e=${res.e})</div>
    </div>
    <div style="font-size:12.5px;font-weight:700;margin-bottom:4px;">32 位彩色比特位切分条：<span style="color:#b91c1c;">■ 符号 S (1位)</span> ｜ <span style="color:#3730a3;">■ 移码阶码 E (8位)</span> ｜ <span style="color:#9a3412;">■ 尾数小数 M (23位)</span></div>
    <div class="bit-strip">${bitsHtml}</div>
    <div style="font-family:Consolas,monospace;font-size:13px;color:var(--muted);margin-bottom:10px;">每 4 位分组：<code>${group4(res.bin32)}</code> ＝ <code>${res.hex8}H</code></div>
    <div class="step-card">
      <div class="step-title">步步板书推演</div>
      ${res.steps.map(s => `<div>• ${s}</div>`).join("")}
    </div>
  `;
}

function loadIeeeDec(v) {
  document.getElementById("ieee-dec-in").value = String(v);
  runIeeeFromDec();
}
function loadIeeeHex(h) {
  document.getElementById("ieee-hex-in").value = h;
  runIeeeFromHex();
}
function runIeeeFromDec() {
  const res = decimalToIeee754(document.getElementById("ieee-dec-in").value);
  if (!res.error) document.getElementById("ieee-hex-in").value = res.hex8;
  renderIeeeVisual(res, "十进制 → IEEE 754");
}
function runIeeeFromHex() {
  const res = ieee754ToDecimal(document.getElementById("ieee-hex-in").value);
  if (!res.error && Number.isFinite(res.value)) document.getElementById("ieee-dec-in").value = String(res.value);
  renderIeeeVisual(res, "十六进制 → 十进制");
}

function loadCachePreset(mv, mu, cv, cu, blk, map, ways, wp, addr, hit, tc, tm) {
  document.getElementById("c-mem-val").value = mv;
  document.getElementById("c-mem-unit").value = mu;
  document.getElementById("c-size-val").value = cv;
  document.getElementById("c-size-unit").value = cu;
  document.getElementById("c-blk").value = blk;
  document.getElementById("c-map").value = map;
  document.getElementById("c-ways").value = ways;
  document.getElementById("c-write").value = wp;
  document.getElementById("c-addr").value = addr;
  document.getElementById("c-hit").value = hit;
  document.getElementById("c-tc").value = tc;
  document.getElementById("c-tm").value = tm;
  runCacheLab();
}

function runCacheLab() {
  const res = solveCache({
    memVal: document.getElementById("c-mem-val").value,
    memUnit: document.getElementById("c-mem-unit").value,
    cacheVal: document.getElementById("c-size-val").value,
    cacheUnit: document.getElementById("c-size-unit").value,
    blockBytes: document.getElementById("c-blk").value,
    mapType: document.getElementById("c-map").value,
    ways: document.getElementById("c-ways").value,
    writePolicy: document.getElementById("c-write").value,
    addrInput: document.getElementById("c-addr").value,
    hitRatePct: document.getElementById("c-hit").value,
    tCache: document.getElementById("c-tc").value,
    tMem: document.getElementById("c-tm").value
  });
  const out = document.getElementById("cache-out");
  if (res.error) {
    out.innerHTML = `<div class="pitfall-box">❌ ${res.error}</div>`;
    return;
  }

  const tagPct = Math.max(18, Math.round((res.t / res.m) * 100));
  const idxPct = res.s > 0 ? Math.max(16, Math.round((res.s / res.m) * 100)) : 0;
  const offPct = Math.max(18, 100 - tagPct - idxPct);
  const idxLabel = res.mapType === "direct" ? `Cache 行号 (${res.s}位)` : `组索引 Set (${res.s}位)`;

  let addrHtml = "";
  if (res.addrDetail) {
    const a = res.addrDetail;
    addrHtml = `<div class="tip-box">
      <b>🔍 具体地址 <code>${a.raw}</code>（十进制 ${a.addrVal} / ${a.addrHex}）定位结果：</b><br/>
      • 主存块号 = ⌊${a.addrVal} ÷ ${res.blockBytes}⌋ = <b>${a.blockNo}</b>，块内偏移 = ${a.addrVal} mod ${res.blockBytes} = <b>${a.offset}</b><br/>
      • ${res.mapType === "full" ? "全相联：可放入任意 0~" + (res.lines - 1) + " 行，标记 Tag = " + a.blockNo : `${res.mapType === "direct" ? "Cache 行号" : "Cache 组号"} = ${a.blockNo} mod ${res.sets} = <b>${a.setIdx}</b>，标记 Tag = ⌊${a.blockNo} ÷ ${res.sets}⌋ = <b>${a.tagVal}</b>（${a.tagHex}）`}
    </div>`;
  }

  out.innerHTML = `
    <div style="font-size:13px;font-weight:700;">主存地址总位数 m = ${res.m} 位（共 ${res.lines} 行，${res.sets} 组，${res.E} 路）：</div>
    <div class="addr-bar">
      <div class="addr-tag" style="width:${tagPct}%">标记 Tag · ${res.t} 位<br/><small>bit ${res.m - 1}~${res.s + res.b}</small></div>
      ${res.s > 0 ? `<div class="addr-idx" style="width:${idxPct}%">${idxLabel}<br/><small>bit ${res.s + res.b - 1}~${res.b}</small></div>` : ""}
      <div class="addr-off" style="width:${offPct}%">块内偏移 · ${res.b} 位<br/><small>bit ${res.b - 1}~0</small></div>
    </div>
    <div class="grid-3">
      <div class="mini-box">
        <div class="mini-head">基础总容量（数据+Tag+有效位）</div>
        <p>每行 = ${res.blockBytes}×8 + ${res.t} + 1 = <b>${res.basicBitsPerLine} 位</b><br/>
        总计 = ${res.lines} × ${res.basicBitsPerLine} = <b>${res.basicTotalBits} 位（${res.basicTotalBytes} B）</b></p>
      </div>
      <div class="mini-box">
        <div class="mini-head">含脏位(${res.dirtyBits})与LRU(${res.lruBits})总容量</div>
        <p>每行 = ${res.fullBitsPerLine} 位<br/>
        总计 = <b>${res.fullTotalBits} 位（${res.fullTotalBytes} B）</b></p>
      </div>
      <div class="mini-box">
        <div class="mini-head">平均访存时间 AMAT (H=${(res.amat.H * 100).toFixed(2)}%)</div>
        <p>串行先查Cache：<b>${res.amat.amatSerial.toFixed(3)} ns</b>（效率 ${res.amat.efficiencySerial.toFixed(1)}%）<br/>
        并行同时查：<b>${res.amat.amatParallel.toFixed(3)} ns</b></p>
      </div>
    </div>
    ${addrHtml}
  `;
}

function loadPerfPreset(mhz, ic, pairs, optIdx, optFactor) {
  document.getElementById("p-mhz").value = mhz;
  document.getElementById("p-ic").value = ic;
  pairs.forEach((p, i) => {
    document.getElementById("p-r" + i).value = p[0];
    document.getElementById("p-c" + i).value = p[1];
  });
  document.getElementById("p-opt-idx").value = optIdx;
  document.getElementById("p-opt-factor").value = optFactor;
  runPerfLab();
}

function formatDuration(sec) {
  if (sec >= 1) return `${sec.toFixed(4)} s`;
  if (sec >= 1e-3) return `${(sec * 1e3).toFixed(4)} ms`;
  return `${(sec * 1e6).toFixed(2)} μs`;
}

function runPerfLab() {
  const classes = [0, 1, 2, 3].map(i => ({
    name: ["A类", "B类", "C类", "D类"][i],
    pct: document.getElementById("p-r" + i).value,
    cpi: document.getElementById("p-c" + i).value
  }));
  const res = solveCpuPerf({
    mhz: document.getElementById("p-mhz").value,
    ic: document.getElementById("p-ic").value,
    classes,
    optIdx: document.getElementById("p-opt-idx").value,
    optFactor: document.getElementById("p-opt-factor").value
  });
  const out = document.getElementById("perf-out");
  if (res.error) {
    out.innerHTML = `<div class="pitfall-box">❌ ${res.error}</div>`;
    return;
  }
  out.innerHTML = `
    <div class="grid-4" style="margin-bottom:12px;">
      <div class="mini-box"><div class="mini-head">优化前平均 CPI / MIPS</div><strong>CPI = ${res.oldCPI.toFixed(4)}</strong><br/>MIPS = ${res.oldMIPS.toFixed(2)}</div>
      <div class="mini-box"><div class="mini-head">优化后平均 CPI / MIPS</div><strong>CPI = ${res.newCPI.toFixed(4)}</strong><br/>MIPS = ${res.newMIPS.toFixed(2)}</div>
      <div class="mini-box"><div class="mini-head">执行时间变化</div>旧：${formatDuration(res.oldTimeSec)}<br/>新：<b>${formatDuration(res.newTimeSec)}</b></div>
      <div class="mini-box"><div class="mini-head">程序加速比</div><span class="result-badge">${res.speedup.toFixed(4)}×</span><br/><span class="muted">时钟周期 ${res.clockNs.toFixed(2)} ns</span></div>
    </div>
    <table class="nice-table">
      <tr><th>类别</th><th>原占比</th><th>CPI</th><th>原条数</th><th>原周期数</th><th>新条数</th><th>新周期数</th></tr>
      ${res.rows.filter(r => r.pct > 0).map(r => `<tr><td><b>${r.name}</b></td><td>${r.pct}%</td><td>${r.cpi}</td><td>${r.oldCnt}</td><td>${r.oldCyc}</td><td>${r.newCnt}</td><td>${r.newCyc}</td></tr>`).join("")}
      <tr><td><b>合计</b></td><td>100%</td><td>—</td><td><b>${res.oldIC}</b></td><td><b>${res.oldCycles}</b></td><td><b>${res.newIC}</b></td><td><b>${res.newCycles}</b></td></tr>
    </table>
    ${res.newCPI > res.oldCPI && res.speedup > 1 ? `<div class="tip-box">💡 <b>经典考题现象解释：</b>虽然平均 CPI 从 ${res.oldCPI.toFixed(4)} <b>升高</b>到 ${res.newCPI.toFixed(4)}（MIPS 随之下降），但因为删掉的是低 CPI 快指令，总时钟周期从 ${res.oldCycles} 降到 ${res.newCycles}，所以程序实际运行更快（加速比 ${res.speedup.toFixed(3)}）！</div>` : ""}
  `;
}

function loadMemPreset(tw, tb, cw, cb, base) {
  document.getElementById("m-tw").value = tw;
  document.getElementById("m-tb").value = tb;
  document.getElementById("m-cw").value = cw;
  document.getElementById("m-cb").value = cb;
  document.getElementById("m-base").value = base;
  runMemLab();
}

function runMemLab() {
  const res = solveMemExpansion({
    targetWordsK: document.getElementById("m-tw").value,
    targetBits: document.getElementById("m-tb").value,
    chipWordsK: document.getElementById("m-cw").value,
    chipBits: document.getElementById("m-cb").value,
    baseHex: document.getElementById("m-base").value
  });
  const out = document.getElementById("mem-out");
  if (res.error) {
    out.innerHTML = `<div class="pitfall-box">❌ ${res.error}</div>`;
    return;
  }
  out.innerHTML = `
    <div class="grid-4" style="margin-bottom:12px;">
      <div class="mini-box"><div class="mini-head">位扩展（并联/组）</div><strong>${res.bitExp} 片/组</strong><br/><span class="muted">${res.tb}位 ÷ ${res.cb}位</span></div>
      <div class="mini-box"><div class="mini-head">字扩展（串联组数）</div><strong>${res.wordExp} 组</strong><br/><span class="muted">${res.twK}K ÷ ${res.cwK}K</span></div>
      <div class="mini-box"><div class="mini-head">总芯片数</div><span class="result-badge">${res.totalChips} 片</span></div>
      <div class="mini-box"><div class="mini-head">地址线分工 (共${res.totalAddrBits}根)</div>片内：<code>${res.inChipRange}</code><br/>片选：<code>${res.csRange}</code></div>
    </div>
    <table class="nice-table">
      <tr><th>组号</th><th>高 ${res.csBits} 位片选码</th><th>该组（共 ${res.bitExp} 片并联）地址范围</th><th>每组单元数</th></tr>
      ${res.groups.map(g => `<tr><td>第 ${g.idx} 组</td><td><code>${g.csBin}</code></td><td><code>${g.startHex} ~ ${g.endHex}</code></td><td>${g.countHex} (${res.cwK}K)</td></tr>`).join("")}
    </table>
    ${res.truncated ? `<div class="muted">（仅展示前 16 组，共 ${res.wordExp} 组）</div>` : ""}
  `;
}
