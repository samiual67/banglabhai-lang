<div align="center">

<img src="assets/bangla_Bhai.jpeg" alt="BanglaBhai" width="240">

<h1>BANGLABHAI LANG</h1>

<p><b>Banglish keyword diye lekha ekta programming language.</b><br>
Tokenizer theke interpreter, shob JavaScript e. Zero dependency.</p>

<p>
<img src="https://img.shields.io/badge/NODE-%E2%89%A518-3c873a?style=for-the-badge" alt="Node">
<img src="https://img.shields.io/badge/DEPENDENCIES-0-f4b63f?style=for-the-badge" alt="Zero dependencies">
<img src="https://img.shields.io/badge/TESTS-7%20PASSING-brightgreen?style=for-the-badge" alt="Tests">
<img src="https://img.shields.io/badge/LICENSE-ISC-ee4b83?style=for-the-badge" alt="License">
</p>

<p>
<a href="#quick-start"><b>Quick start</b></a> &nbsp;|&nbsp;
<a href="#language-tour"><b>Language tour</b></a> &nbsp;|&nbsp;
<a href="#how-it-works"><b>How it works</b></a> &nbsp;|&nbsp;
<a href="#roadmap"><b>Roadmap</b></a> &nbsp;|&nbsp;
<a href="#faq"><b>FAQ</b></a>
</p>

</div>

---

## Ekbar dekho

<table>
<tr>
<td width="50%" valign="top">

**BanglaBhai**

```
shuru bhai
  bhai eta holo cha = 0;
  jotokkhon bhai (cha < 3) {
    cha += 1;
    dekha bhai "Cha number", cha;
  }
  dekha bhai "Bill dao bhai!";
shesh bhai
```

</td>
<td width="50%" valign="top">

**Same logic, JavaScript e**

```js
let cha = 0;
while (cha < 3) {
  cha += 1;
  console.log("Cha number", cha);
}
console.log("Bill dao bhai!");
```

</td>
</tr>
</table>

Output:

```
Cha number 1
Cha number 2
Cha number 3
Bill dao bhai!
```

---

## Highlights

| | |
| --- | --- |
| **Banglish keyword** | `dekha bhai`, `jodi bhai`, `porerta dekh bhai`. Multi-word keyword full support. |
| **Zero dependency** | Shudhu Node.js. `npm install` lagbe na. |
| **Dui jaygay chole** | Terminal CLI ar browser playground, ek-i interpreter. |
| **Line number shoho error** | Bhul hole kon line e hoyeche bole dey. |
| **Chhoto ar poRar moto** | ~450 line. Compiler kibhabe kaj kore shikhte perfect. |
| **Tested** | `npm test` e 7 ta test. |

---

## Quick start

> Requirement: [Node.js](https://nodejs.org) 18 ba tar upore.

```bash
git clone https://github.com/samiual67/banglabhai-lang.git
cd banglabhai-lang
node src/index.js test.bb
```

**Command hishebe use korte:**

```bash
npm link
banglabhai test.bb
```

**Browser e:** `index.html` open koro, code lekho, **Run** chapo.

**Test:**

```bash
npm test
```

---

## Language tour

Prottek program `shuru bhai` diye shuru, `shesh bhai` diye shesh. Prottek statement `;` diye shesh. Comment `//` diye.

<details open>
<summary><b>Keyword cheat sheet</b></summary>

<br>

| Keyword | Mane | JavaScript er moto |
| --- | --- | --- |
| `shuru bhai` / `shesh bhai` | program start / end | program boundary |
| `bhai eta holo` | variable declare | `let` |
| `dekha bhai` | print | `console.log` |
| `jodi bhai` | if | `if` |
| `othoba bhai` | else if | `else if` |
| `nahoy bhai` | else | `else` |
| `jotokkhon bhai` | while | `while` |
| `thamo bhai` | break | `break` |
| `porerta dekh bhai` | continue | `continue` |
| `thik` / `vul` / `faka` | true / false / null | `true` / `false` / `null` |

</details>

<details>
<summary><b>Variable ar type</b></summary>

<br>

```
shuru bhai
  bhai eta holo a = 10 + (15 * 20);
  bhai eta holo naam = "Sami";
  bhai eta holo ready = thik;
  bhai eta holo kichuna = faka;
  a += 5;
shesh bhai
```

Type: number, string, `thik`, `vul`, `faka`.

</details>

<details>
<summary><b>Print</b></summary>

<br>

Comma diye ekadhik value deya jay.

```
dekha bhai "Hello", 5, thik;
```

```
Hello 5 thik
```

</details>

<details>
<summary><b>Conditional</b></summary>

<br>

```
shuru bhai
  bhai eta holo a = 10;
  jodi bhai (a < 5) {
    dekha bhai "choto";
  } othoba bhai (a < 20) {
    dekha bhai "majhari";
  } nahoy bhai {
    dekha bhai "boro";
  }
shesh bhai
```

</details>

<details>
<summary><b>Loop, break, continue</b></summary>

<br>

```
shuru bhai
  bhai eta holo a = 0;
  jotokkhon bhai (a < 10) {
    a += 1;
    jodi bhai (a == 5) { porerta dekh bhai; }
    jodi bhai (a == 8) { thamo bhai; }
    dekha bhai a;
  }
shesh bhai
```

</details>

<details>
<summary><b>Operator</b></summary>

<br>

| Dhoron | Operator |
| --- | --- |
| Arithmetic | `+` `-` `*` `/` `%` |
| Comparison | `<` `>` `<=` `>=` `==` `!=` |
| Logical | `&&` `\|\|` `!` |
| Assignment | `=` `+=` `-=` `*=` `/=` |

`&&` ar `||` short-circuit kore. `==` ar `!=` type o check kore.

Precedence (kom theke beshi): `||`, `&&`, `== !=`, `< > <= >=`, `+ -`, `* / %`, unary `- !`.

</details>

---

## How it works

```mermaid
flowchart LR
    A["source code<br/>(.bb)"] --> B["Tokenizer<br/>tokens"]
    B --> C["Parser<br/>AST"]
    C --> D["Interpreter<br/>tree-walking"]
    D --> E["Output"]
```

Ekta line er journey:

```
dekha bhai "hi", 5;
```

```
Token   KEYWORD(dekha bhai)  STRING(hi)  OP(,)  NUMBER(5)  OP(;)
AST     Print { args: [ Literal("hi"), Literal(5) ] }
Output  hi 5
```

### Project structure

```
banglabhai-lang/
├── src/
│   ├── tokenizer.js     source ke token e bhange, line track kore
│   ├── parser.js        recursive descent, AST banay
│   ├── interpreter.js   AST chalay, block scope handle kore
│   └── index.js         CLI entry
├── tests/
│   └── run.js           test runner
├── assets/              hero image
├── index.html           homepage + playground
├── style.css
└── test.bb              sample program
```

---

## Error message

Error e shobshomoy line number thake.

```
Error: line 3: x declare kora hoyni
```

| Message | Karon |
| --- | --- |
| `x declare kora hoyni` | declare na kore variable use |
| `Shunno diye bhag kora jay na` | zero diye division |
| `; lagbe, pawa gelo: ...` | semicolon bhule gechho |
| `String shesh hoyni` | closing `"` nai |
| `Ojana character: @` | unknown character |

---

## Roadmap

- [x] Tokenizer, parser, interpreter
- [x] Variable, arithmetic, logic
- [x] Conditional ar loop (break, continue)
- [x] CLI ar browser playground
- [x] Line number shoho error
- [x] Automated test
- [ ] Function
- [ ] `for` loop
- [ ] Array
- [ ] Input nea (read)
- [ ] String escape (`\n`)
- [ ] Regional dialect alias (rangpuri, achholik)

---

## FAQ

<details>
<summary><b>Eta ki real project e use kora jay?</b></summary>
<br>
Na. Eta shekhar ar moja korar language. Language kibhabe banay, seta bujhte shobcheye bhalo.
</details>

<details>
<summary><b>Nijer keyword bodlate chaile?</b></summary>
<br>

`src/tokenizer.js` er `KEYWORDS` array te bodlaw. Parser e o oi shobdo gulo use hoy, tai shekhaneo bodlate hobe.
</details>

<details>
<summary><b>Kono install lagbe?</b></summary>
<br>
Shudhu Node.js. Kono package install lagbe na.
</details>

---

## Contributing

Bug paile ba notun feature chaile issue kholo ba pull request pathao. Pull request er age `npm test` chalio.

## License

ISC. Banano [@samiual67](https://github.com/samiual67) er dwara.

<div align="center">
<br>
<b>Bill dao bhai!</b>
</div>