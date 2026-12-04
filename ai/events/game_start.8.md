# game_start.8

- **Type:** Event
- **ID:** `game_start.8`
- **Listed in:** [Events > game_start](https://www.stnewhorizons.org/ai/events/groups/game-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.8](https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `game_start` (faction: generic, category: misc, 12 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `game_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "game_start.8"*
- Set Starting Resources: **yes**
- **If the following is true:**
  - Is Tng Era: **yes**
- **Then do:**
  - Set Tng Starting Resources: **yes**
- **If the following is true:**
  - Country Uses Consumer Goods: **yes**
- **Then do:**
  - Small Fixed Consumer Goods Reward: **yes**
- **If the following is true:**
  - Has origin **Dominion**
- **Then do:**
  - Large Plus Fixed Ketracel White Reward: **yes**
- **If the following is true:**
  - Is an Assimilator empire
  - Is AI-controlled
- **Then do:**
  - Gain Society Research +17500, Physics Research +17500, Engineering Research +17500, Energy Credits +6000, Alloys +6000, Dilithium +6000, Supplies +6000, Trained Officers +6000, Deuterium +6000
- **Otherwise, if:**
  - Country flag *"the_dominion"* is set
  - Is AI-controlled
- **Then do:**
  - Gain Society Research +12500, Physics Research +12500, Engineering Research +12500, Energy Credits +4000, Alloys +4000, Dilithium +4000, Ketracel White +5000, Trained Officers +4000, Deuterium +4000

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `empire_init_add_technologies`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
