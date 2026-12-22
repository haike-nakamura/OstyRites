# Osty Rites · 亡灵契约师拓展

作者　**Glaukopis**

[简体中文](#新卡) · [English](#english)

[项目网站 · Website](https://haike-nakamura.github.io/OstyRites/) · [卡牌图鉴 · Card gallery](https://haike-nakamura.github.io/OstyRites/#cards) · [Steam 创意工坊 · Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3860551930)

[v0.1.4 规则测试与互动记录 · Test results](logs/v0.1.4.md)

给《杀戮尖塔 2》的亡灵契约师加了四张牌，都在她自己的卡池里。

## 新卡

### 点主 · Pneumatize

<img src="images/seal.png" width="320" alt="点主卡图">

**1 费 · 稀有技能**

如果奥斯提存活，**召唤**40，将其**更名**为奥提斯。  
**消耗**。

**更名**　不再是奥斯提，持续至死亡。

**升级**　费用降至 0。

### 缓刑 · Reprieve

<img src="images/scales.png" width="320" alt="缓刑卡图">

**1 费 · 罕见技能**

移除一名敌人身上至多20层**灾厄**。  
每移除1层，获得1点**格挡**。

**升级**　至多移除25层灾厄。

### 虔敬 · Eusebeia

<img src="images/vessel.png" width="320" alt="虔敬卡图">

**0 费 · 罕见技能**

失去所有**格挡**。  
每失去5点**格挡**，将一张**灵魂**加入你的抽牌堆。  
**消耗**。

**升级**　每失去4点格挡，加入一张灵魂。

### 命数 · Death Toll

<img src="images/bell.png" width="320" alt="命数卡图">

**2 费 · 稀有攻击**

奥斯提死去。**召唤**1。  
奥斯提造成6点伤害1次。你每**召唤**一次，造成的伤害增加2点。  
本场战斗中，每有一个生物死亡，额外造成伤害1次。

**升级**　每次召唤增加的伤害从2点提高至3点。

## 备注

- 点主的更名效果中「奥提斯」是默认名。可自定义为其他名字，在 Mod 设置修改。
- 改名后，召唤物仍然可以代为承受伤害，且可以正常和召唤效果互动。但他已经不再是奥斯提，你无法再以「奥斯提」这个名字命令他。
- 等他死后，下一次召唤出来的还是奥斯提。
- 「虔敬」消耗全部格挡。例如你有9点格挡，打出未升级的「虔敬」只能拿到一张灵魂，剩下的4点格挡也会失去。
- 「命数」算的是召唤次数，召唤40也只算一次。这张牌开头的召唤和奥斯提的死亡，都计入本次攻击。

## 安装

已经在 Steam 创意工坊订阅的话，跳过下面的步骤，同一个 Mod 只装一份。

1. 退出游戏，在本仓库的 **Releases** 下载 `OstyRites-版本号.zip`。
2. 在 Steam 库中右键《杀戮尖塔 2》，选择「管理」→「浏览本地文件」。
3. 把压缩包里的整个 `OstyRites` 文件夹放进游戏目录下的 `mods` 文件夹。没有 `mods` 就新建一个。
4. 启动游戏，在 Mod 列表中确认已启用 Osty Rites。

支持简体中文和英文，无需前置 Mod。在 Windows 的 v0.115.0 公开测试分支上测试过，尚未验证联机。卡图暂用占位图。

## English

Osty Rites adds four cards to the Necrobinder’s card pool in *Slay the Spire 2*.

### Pneumatize

<img src="images/eng/seal.png" width="320" alt="Pneumatize card">

**1 Energy · Rare Skill**

If Osty is alive, **Summon** 40 and **Rename** him Outis.  
**Exhaust**.

**Rename** — He is no longer **Osty** until he dies.

**Upgrade** — Costs 0 Energy.

### Reprieve

<img src="images/eng/scales.png" width="320" alt="Reprieve card">

**1 Energy · Uncommon Skill**

Remove up to 20 **Doom** from an enemy.  
Gain 1 **Block** per **Doom** removed.

**Upgrade** — Remove up to 25 Doom.

### Eusebeia

<img src="images/eng/vessel.png" width="320" alt="Eusebeia card">

**0 Energy · Uncommon Skill**

Lose all **Block**.  
Add a **Soul** into your Draw Pile for every 5 **Block** lost.  
**Exhaust**.

**Upgrade** — Add a Soul for every 4 Block lost.

### Death Toll

<img src="images/eng/bell.png" width="320" alt="Death Toll card">

**2 Energy · Rare Attack**

Osty dies. **Summon** 1.  
Osty deals 6 damage once. Increase this damage by 2 for each time you **Summoned** this combat.  
Hit once more for each creature that died this combat.

**Upgrade** — Each Summon increases the damage by 3 instead of 2.

### Notes

- Pneumatize renames Osty to Outis by default. You can choose another name in the mod settings.
- He still takes damage for you and benefits from Summon, but he no longer answers to the name “Osty.”
- Once he dies, the next time you Summon, you’ll get Osty back.
- Eusebeia spends all your Block. If you have 9 Block and play an unupgraded Eusebeia, you get one Soul and lose the remaining 4 Block too.
- Death Toll counts how many times you Summon. Summon 40 counts once. Osty’s death and the Summon at the start of the card both count toward that same attack.

### Installation

If you’ve subscribed on Steam Workshop, skip these steps. Install only one copy.

1. Close the game and download `OstyRites-<version>.zip` from **Releases**.
2. In your Steam library, right-click *Slay the Spire 2* and select **Manage → Browse local files**.
3. Extract the entire `OstyRites` folder into the game’s `mods` folder. Create `mods` if needed.
4. Launch the game and check that Osty Rites is enabled in the Mods menu.

Supports Simplified Chinese and English. No other mods required. Tested on Windows with the v0.115.0 public beta. Multiplayer is untested. The card art is temporary.
