import React from "react";
import { terminal } from "~/configs";
import type { TerminalData } from "~/types";

const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789落霞与孤鹜齐飞秋水共长天一色";
const EMOJIS = ["\\(o_o)/", "(˚Δ˚)b", "(^-^*)", "(╯‵□′)╯", "\\(°ˊДˋ°)/", "╰(‵□′)╯"];

const getEmoji = () => {
  return EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
};

interface TerminalState {
  rmrf: boolean;
  content: JSX.Element[];
}

// rain animation is adopted from: https://codepen.io/P3R0/pen/MwgoKv
const HowDare = ({ setRMRF }: { setRMRF: (value: boolean) => void }) => {
  const FONT_SIZE = 12;

  const [emoji, setEmoji] = useState("");
  const [drops, setDrops] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;

    if (!container || !canvas) return;

    canvas.height = container.offsetHeight;
    canvas.width = container.offsetWidth;

    const columns = Math.floor(canvas.width / FONT_SIZE);
    setDrops(Array(columns).fill(1));

    setEmoji(getEmoji());
  }, []);

  const rain = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#2e9244";
    ctx.font = `${FONT_SIZE}px arial`;

    drops.forEach((y, x) => {
      const text = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
      ctx.fillText(text, x * FONT_SIZE, y * FONT_SIZE);
    });

    setDrops(
      drops.map((y) => {
        // sends the drop back to the top randomly after it has crossed the screen
        // adding randomness to the reset to make the drops scattered on the Y axis
        if (y * FONT_SIZE > canvas.height && Math.random() > 0.975) return 1;
        // increments Y coordinate
        else return y + 1;
      })
    );
  };

  useInterval(rain, 33);

  return (
    <div
      ref={containerRef}
      className="fixed size-full bg-black text-white"
      onClick={() => setRMRF(false)}
    >
      <canvas ref={canvasRef}></canvas>
      <div className="font-avenir absolute h-28 text-center space-y-4 m-auto inset-0">
        <div text-4xl>{emoji}</div>
        <div text-3xl>HOW DARE YOU!</div>
        <div>Click to go back</div>
      </div>
    </div>
  );
};

export default class Terminal extends React.Component<{}, TerminalState> {
  private history = [] as string[];
  private curHistory = 0;
  private curInputTimes = 0;
  private curDirPath = [] as any;
  private curChildren = terminal as any;
  private commands: {
    [key: string]: { (): void } | { (arg?: string): void };
  };

  constructor(props: {}) {
    super(props);
    this.state = {
      content: [],
      rmrf: false
    };
this.commands = {
  cd: this.cd,
  ls: this.ls,
  cat: this.cat,
  clear: this.clear,
  help: this.help,
  about: () => this.generateResultRow(
    this.curInputTimes,
    <span>
  wow t’es arrivé jusqu’ici ? t’es un bon en vrai.<br />
  moi c’est Nathan Grand, 18 ans, bachelier STI2D.<br /><br />

  je suis pas tombé dans l’informatique par passion d’enfance — ça a commencé
  le jour où une proche s’est fait arnaquer de plus de 1500€ sur Discord,
  et moi j’étais là, impuissant.<br />
  depuis, j’essaie de comprendre les systèmes pour ne plus subir mais agir.<br /><br />

  entre code, design, photo et création, j’avance, j’apprends et je construis mon propre chemin.
</span>
  ),
socials: () =>
  this.generateResultRow(
    this.curInputTimes,
    <div className="space-y-1 font-mono">
      <div>
        <span className="text-orange-400">github</span>{" "}
        <a
          href="https://github.com/r4ml4"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >ramla</a>
      </div>

      <div>
        <span className="text-orange-400">X</span>{" "}
        <a
          href="https://x.com/HunterXss84657"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          HunterXss84657
        </a>
      </div>

      <div>
        <span className="text-orange-400">mail</span>{" "}
        <a
          href="mailto:nathangrand741@gmail.com"
          className="text-blue-400 hover:underline"
        >
          nathangrand741@gmail.com
        </a>
      </div>
    </div>
  ),
  skills: () => this.generateResultRow(
    this.curInputTimes,
<span>
  <div>
    <span className="text-orange-400 font-bold">Languages :</span>{" "}
    <span className="text-blue-400"><br />HTML, CSS, JavaScript, PHP, Python, C, C#, XAML</span>
  </div>
  <div>
    <span className="text-orange-400 font-bold">Libraries / Frameworks :</span>{" "}
    <span className="text-blue-400"><br />React / Next.js (intermediate), Node.js, Arduino</span>
  </div>
  <div>
    <span className="text-orange-400 font-bold">Databases / Tools :</span>{" "}
    <span className="text-blue-400"><br />PostgreSQL (intermediate), MongoDB (intermediate), MySQL (intermediate)</span>
  </div>
  <div>
    <span className="text-orange-400 font-bold">Discord Bots :</span>{" "}
    <span className="text-blue-400"><br />JavaScript (Node.js) avec discord.js</span>
  </div>
</span>
  ),
  projects: () => this.generateResultRow(
    this.curInputTimes,
<span>
  <div className="text-yellow-300 font-bold">🚧 Work in Progress 🚧</div>
  <div>La section de mes projets est actuellement en cours de mise à jour.</div>
  <div>Merci de revenir bientôt pour découvrir mon portfolio !</div>
</span>
  ),
  resume: () => this.generateResultRow(
    this.curInputTimes,
<span>
  Voici mon CV : <a href="https://drive.google.com/file/d/1b4QJ7ACa_ViBXWvgsaRmiQFJ6KuilQML/view?usp=sharing" target="_blank" className="text-blue-400 underline">Click here</a>
</span>  ),
  experience: () => this.generateResultRow(
    this.curInputTimes,
<span>
💼 Experience:
<br />- Freelance Developer: Création d’un site web pour un client (Frontend & Full-stack)  
<br />- Restauration: Expérience en cuisine et en management d’équipe  
<br />- Autres projets perso: Développement de bots Discord et projets scolaires
</span>  ),
  goals: () => this.generateResultRow(
    this.curInputTimes,
<span>
🎯 Goals:
<br />- Rendre fiers mes parents 
<br />- Devenir champion du monde de boxe 🥊  
<br />- Toujours être entouré de personnes positives et drole 
<br />- Apprendre, progresser et ne jamais arrêter de découvrir de nouvelles choses
</span>
  ),
  clicks: () => this.generateResultRow(
    this.curInputTimes,
<span>
  <div className="text-yellow-300 font-bold">🚧 Work in Progress 🚧</div>
Cette fonctionnalité est encore en développement. Revenez plus tard !
</span>  ),
  blogs: () => this.generateResultRow(
    this.curInputTimes,
    <span>✍️ Nothing meaningful here :)</span>
  ),
"sudo rm -rf /*": () => {
  this.generateResultRow(
    this.curInputTimes,
    <span>dis coucou à la caméra</span>
  );
},
};
  }

  componentDidMount() {
    this.reset();
    this.generateInputRow(this.curInputTimes);
  }

  reset = () => {
    const terminal = document.querySelector("#terminal-content") as HTMLElement;
    terminal.innerHTML = "";
  };

  addRow = (row: JSX.Element) => {
    if (this.state.content.find((item) => item.key === row.key)) return;

    const content = this.state.content;
    content.push(row);
    this.setState({ content });
  };

  getCurDirName = () => {
    if (this.curDirPath.length === 0) return "~";
    else return this.curDirPath[this.curDirPath.length - 1];
  };

  getCurChildren = () => {
    let children = terminal as any;
    for (const name of this.curDirPath) {
      children = children.find((item: TerminalData) => {
        return item.title === name && item.type === "folder";
      }).children;
    }
    return children;
  };

  // move into a specified folder
  cd = (args?: string) => {
    if (args === undefined || args === "~") {
      // move to root
      this.curDirPath = [];
      this.curChildren = terminal;
    } else if (args === ".") {
      // stay in the current folder
      return;
    } else if (args === "..") {
      // move to parent folder
      if (this.curDirPath.length === 0) return;
      this.curDirPath.pop();
      this.curChildren = this.getCurChildren();
    } else {
      // move to certain child folder
      const target = this.curChildren.find((item: TerminalData) => {
        return item.title === args && item.type === "folder";
      });
      if (target === undefined) {
        this.generateResultRow(
          this.curInputTimes,
          <span>{`cd: no such file or directory: ${args}`}</span>
        );
      } else {
        this.curChildren = target.children;
        this.curDirPath.push(target.title);
      }
    }
  };

  // display content of a specified folder
  ls = () => {
    const result = [];
    for (const item of this.curChildren) {
      result.push(
        <span
          key={`terminal-result-ls-${this.curInputTimes}-${item.id}`}
          className={`${item.type === "file" ? "text-white" : "text-purple-300"}`}
        >
          {item.title}
        </span>
      );
    }
    this.generateResultRow(
      this.curInputTimes,
      <div className="grid grid-cols-4 w-full">{result}</div>
    );
  };

  // display content of a specified file
  cat = (args?: string) => {
    const file = this.curChildren.find((item: TerminalData) => {
      return item.title === args && item.type === "file";
    });

    if (file === undefined) {
      this.generateResultRow(
        this.curInputTimes,
        <span>{`cat: ${args}: No such file or directory`}</span>
      );
    } else {
      this.generateResultRow(this.curInputTimes, <span>{file.content}</span>);
    }
  };

  // clear terminal
  clear = () => {
    this.curInputTimes += 1;
    this.reset();
  };

help = () => {
  const helpContent = (
    <div>
      <div className="font-bold mb-2">Available commands:</div>
      <ul className="list-disc ml-6 space-y-1">
        <li>🌟 about - En savoir plus sur moi</li>
        <li>🌐 socials - Retrouvez-moi sur le web</li>
        <li>💻 skills - Découvrez mes compétences techniques</li>
        <li>🚀 projects - Regardez quelques-uns de mes projets sympas</li>
        <li>📄 resume - Jetez un œil à mon CV</li>
        <li>💼 experience - Explorez mon parcours professionnel</li>
        <li>🎯 goals - Découvrez mes objectifs</li>
        <li>📸 clicks - Je poste ici des photos aléatoires :)</li>
        <li>🧹 clear - Nettoyer le terminal</li>
        <li>✍️ blogs - Rien de vraiment intéressant ici :)</li>
        <li>⚠️ sudo rm -rf /* - À essayer à vos risques et périls !</li>
      </ul>
    </div>
  );

  this.generateResultRow(this.curInputTimes, helpContent);
};

  autoComplete = (text: string) => {
    if (text === "") return text;

    const input = text.split(" ");
    const cmd = input[0];
    const args = input[1];

    let result = text;

    if (args === undefined) {
      const guess = Object.keys(this.commands).find((item) => {
        return item.substring(0, cmd.length) === cmd;
      });
      if (guess !== undefined) result = guess;
    } else if (cmd === "cd" || cmd === "cat") {
      const type = cmd === "cd" ? "folder" : "file";
      const guess = this.curChildren.find((item: TerminalData) => {
        return item.type === type && item.title.substring(0, args.length) === args;
      });
      if (guess !== undefined) result = cmd + " " + guess.title;
    }
    return result;
  };

  keyPress = (e: React.KeyboardEvent) => {
    const keyCode = e.key;
    const inputElement = document.querySelector(
      `#terminal-input-${this.curInputTimes}`
    ) as HTMLInputElement;
    const inputText = inputElement.value.trim();
    const input = inputText.split(" ");

    if (keyCode === "Enter") {
      // ----------- run command -----------
      this.history.push(inputText);

      const cmd = input[0];
      const args = input[1];

      // we can't edit the past input
      inputElement.setAttribute("readonly", "true");

const fullCommand = inputText;

if (fullCommand && Object.keys(this.commands).includes(fullCommand)) {
  this.commands[fullCommand]();
}
else if (cmd && Object.keys(this.commands).includes(cmd)) {
  this.commands[cmd](args);
}
else {
  this.generateResultRow(
    this.curInputTimes,
    <span>{`zsh: command not found: ${cmd}`}</span>
  );
}

      this.curHistory = this.history.length;

      this.curInputTimes += 1;
      this.generateInputRow(this.curInputTimes);
    } else if (keyCode === "ArrowUp") {
      // ----------- previous history command -----------
      if (this.history.length > 0) {
        if (this.curHistory > 0) this.curHistory--;
        const historyCommand = this.history[this.curHistory];
        inputElement.value = historyCommand;
      }
    } else if (keyCode === "ArrowDown") {
      // ----------- next history command -----------
      if (this.history.length > 0) {
        if (this.curHistory < this.history.length) this.curHistory++;
        if (this.curHistory === this.history.length) inputElement.value = "";
        else {
          const historyCommand = this.history[this.curHistory];
          inputElement.value = historyCommand;
        }
      }
    } else if (keyCode === "Tab") {
      // ----------- auto complete -----------
      inputElement.value = this.autoComplete(inputText);
      // prevent tab outside the terminal
      e.preventDefault();
    }
  };

  focusOnInput = (id: number) => {
    const input = document.querySelector(`#terminal-input-${id}`) as HTMLInputElement;
    input.focus();
  };

  generateInputRow = (id: number) => {
    const newRow = (
      <div key={`terminal-input-row-${id}`} flex>
        <div className="w-max hstack space-x-1.5">
          <span text-yellow-200>
            @r4ml4 <span text-green-300>{this.getCurDirName()}</span>
          </span>
          <span text-red-400>{">"}</span>
        </div>
        <input
          id={`terminal-input-${id}`}
          className="flex-1 px-1 text-white outline-none bg-transparent"
          onKeyDown={this.keyPress}
          autoFocus={true}
        />
      </div>
    );
    this.addRow(newRow);
  };

  generateResultRow = (id: number, result: JSX.Element) => {
    const newRow = (
      <div key={`terminal-result-row-${id}`} break-all>
        {result}
      </div>
    );
    this.addRow(newRow);
  };

  render() {
    return (
      <div
        className="terminal font-terminal font-normal relative h-full bg-gray-800/90 overflow-y-scroll"
        text="white sm"
        onClick={() => this.focusOnInput(this.curInputTimes)}
      >
        {this.state.rmrf && (
          <HowDare setRMRF={(value: boolean) => this.setState({ rmrf: value })} />
        )}

  <div className="w-full text-center py-2 font-mono text-white">
    <div>
      Last login: {new Date().toLocaleString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })}
    </div>
    <div>Type <span className="text-yellow-300">help</span> to see available commands.</div>
    <div>Press <span className="text-yellow-300">Tab</span> for autocompletion.</div>
    <div>Click the <span className="text-red-300">red button</span> in the top left corner to close this terminal and go back.</div>
  </div>

        <div id="terminal-content" p="x-1.5 b-2">
          {this.state.content}
        </div>
      </div>
    );
  }
}
