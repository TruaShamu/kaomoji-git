# kaomoji-git ``(*^▽^*)``

## Install

```bash
npm install -g kaomoji-git
kaomoji-install
```

## How it works ``(・_・ヾ)``

kaomoji-git detects [conventional commit](https://www.conventionalcommits.org/) types and picks a matching kaomoji:

Before:
```
feat: add dark mode
```

After:
```
feat: add dark mode (≧◡≦)
```

## Commands ``(•̀ᴗ•́)و``

```bash
kaomoji enable          # turn it on (*^▽^*)
kaomoji disable         # turn it off (╯︵╰,)
kaomoji status          # check current state

kaomoji config                    # show all config
kaomoji config position prefix    # kaomoji before the message
kaomoji config position suffix    # kaomoji after the message (default)
```

## Uninstall ``(╯︵╰,)``

```bash
kaomoji-install uninstall
npm uninstall -g kaomoji-git
```

## Config

Settings are stored per-user at `~/.kaomoji-gitrc.json`. Available options:

| Key | Values | Default |
|-----|--------|---------|
| `enabled` | `true` / `false` | `true` |
| `position` | `prefix` / `suffix` | `suffix` |
| `kaomojiPath` | path to custom JSON | built-in |

## Custom kaomojis ``(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧``

Create your own kaomoji map and point to it:

```bash
kaomoji config kaomojiPath ~/my-kaomojis.json
```

Format:
```json
{
  "feat": ["(☆▽☆)", "٩(◕‿◕｡)۶"],
  "fix": ["(；☉_☉)"],
  "default": ["(◕‿◕)"]
}
```