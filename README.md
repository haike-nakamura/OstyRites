# Osty Rites · 亡灵契约师拓展

作者　**Glaukopis**

[简体中文](#新卡) · [English](#english)

[项目网站 · Website](https://haike-nakamura.github.io/OstyRites/) · [卡牌图鉴 · Card gallery](https://haike-nakamura.github.io/OstyRites/#cards) · [Steam 创意工坊 · Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3860551930)

[v0.2.0 规则测试与互动记录 · Test results](logs/v0.2.0.md)

给《杀戮尖塔 2》的亡灵契约师加了九张牌，都在她自己的卡池里。

## 新卡

### 点主 · Pneumatize

<img src="images/seal.png" width="300" alt="点主">

**1 费 · 稀有技能**

如果奥斯提存活，召唤30，将其更名为奥提斯。  
消耗。  
更名　不再是奥斯提，持续至死亡。

**升级**　召唤40。

### 缓刑 · Reprieve

<img src="images/scales.png" width="300" alt="缓刑">

**1 费 · 罕见技能**

移除一名敌人身上至多20层灾厄。  
每移除1层，获得1点格挡。

**升级**　至多移除10层，每层获得2点格挡。

### 虔敬 · Eusebeia

<img src="images/vessel.png" width="300" alt="虔敬">

**0 费 · 罕见技能**

失去所有格挡。  
每失去5点格挡，将一张灵魂加入你的抽牌堆。  
消耗。

**升级**　每失去4点格挡，加入一张灵魂。

### 命数 · Death Toll

<img src="images/bell.png" width="300" alt="命数">

**2 费 · 稀有攻击**

奥斯提死去。召唤1。  
奥斯提造成的伤害为本场战斗中你召唤次数的2倍，攻击次数等于本场战斗中生物死亡的次数。  
消耗。

**升级**　每次召唤贡献3点伤害。

### 供奉 · Oblation

<img src="images/oblation.png" width="300" alt="供奉">

**0 费 · 普通技能**

奥斯提死去。  
将一张灵魂分别加入你的手牌和抽牌堆中。  
消耗。

**升级**　两张灵魂均升级。

### 招祸 · Goety

<img src="images/goety.png" width="300" alt="招祸">

**2 费 · 普通技能**

召唤9。  
给予12层灾厄。

**升级**　召唤11，给予14层灾厄。

### 敛凶待时 · Systole

<img src="images/systole.png" width="300" alt="敛凶待时">

**0 费 · 罕见技能**

将奥斯提的最大生命值降至其当前生命值。  
获得等同于降低数值的格挡。

**升级**　增加保留。

### 什伍连坐 · Miasma

<img src="images/miasma.png" width="300" alt="什伍连坐">

**2 费 · 罕见技能**

给予20层灾厄。  
若目标的灾厄大于等于其当前生命值，立即杀死它，并给予所有其他敌人等同于目标死前灾厄层数的灾厄。

**升级**　给予26层灾厄。

### 万厄一身 · Pharmakos

<img src="images/pharmakos.png" width="300" alt="万厄一身">

**1 费 · 罕见技能**

虚无。  
给予10层灾厄。  
将所有其他敌人身上的灾厄转移至该敌人身上。

**升级**　给予14层灾厄，保留虚无。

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

支持简体中文和英文，无需前置 Mod。在 Windows 的 v0.115.0 公开测试分支上测试过，尚未验证联机。

## English

Osty Rites adds nine cards to the Necrobinder’s card pool in *Slay the Spire 2*.

### Pneumatize

<img src="images/eng/seal.png" width="300" alt="Pneumatize">

**1 Energy · Rare Skill**

If Osty is alive, Summon 30 and Rename him Outis.  
Exhaust.  
Rename — He is no longer Osty until he dies.

**Upgrade** — Summon 40.

### Reprieve

<img src="images/eng/scales.png" width="300" alt="Reprieve">

**1 Energy · Uncommon Skill**

Remove up to 20 Doom from an enemy.  
Gain 1 Block per Doom removed.

**Upgrade** — Remove up to 10 Doom and gain 2 Block per Doom removed.

### Eusebeia

<img src="images/eng/vessel.png" width="300" alt="Eusebeia">

**0 Energy · Uncommon Skill**

Lose all Block.  
Add a Soul to your Draw Pile for every 5 Block lost.  
Exhaust.

**Upgrade** — Gain a Soul for every 4 Block lost.

### Death Toll

<img src="images/eng/bell.png" width="300" alt="Death Toll">

**2 Energy · Rare Attack**

Osty dies. Summon 1.  
Osty hits once per death this combat. Each hit deals 2 damage for each time you Summoned this combat.  
Exhaust.

**Upgrade** — Each Summon contributes 3 damage per hit.

### Oblation

<img src="images/eng/oblation.png" width="300" alt="Oblation">

**0 Energy · Common Skill**

Osty dies.  
Add a Soul to your Hand and another to your Draw Pile.  
Exhaust.

**Upgrade** — Both Souls are upgraded.

### Goety

<img src="images/eng/goety.png" width="300" alt="Goety">

**2 Energy · Common Skill**

Summon 9.  
Apply 12 Doom.

**Upgrade** — Summon 11 and apply 14 Doom.

### Systole

<img src="images/eng/systole.png" width="300" alt="Systole">

**0 Energy · Uncommon Skill**

Reduce Osty’s Max HP to his current HP.  
Gain Block equal to the amount lost.

**Upgrade** — Gain Retain.

### Miasma

<img src="images/eng/miasma.png" width="300" alt="Miasma">

**2 Energy · Uncommon Skill**

Apply 20 Doom.  
If the target has at least as much Doom as HP, kill it immediately and apply its full Doom total to ALL other enemies.

**Upgrade** — Apply 26 Doom.

### Pharmakos

<img src="images/eng/pharmakos.png" width="300" alt="Pharmakos">

**1 Energy · Uncommon Skill**

Ethereal.  
Apply 10 Doom.  
Move all Doom from ALL other enemies to this enemy.

**Upgrade** — Apply 14 Doom. Ethereal stays.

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

Supports Simplified Chinese and English. No other mods required. Tested on Windows with the v0.115.0 public beta. Multiplayer is untested.
