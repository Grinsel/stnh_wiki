# Select an Amount of Support

- **Type:** Event
- **ID:** `STH_relic_hunters.702`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.702](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.702)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Select an Amount of Support (text key `STH_relic_hunters.702.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ship_offloading_cargo` ([image](https://www.stnewhorizons.org/pictures/ship_offloading_cargo.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

Now that we have selected a group of specialists to take the cultural riches of the \[STH_relic_hunters_mark_country.GetName\], we must decide how much we want to pay them for the job, as well as how much backing (both financial and material) we wish to give them:

## Options (5)

1. Minimal Payout.
2. Moderate Incentive.
3. Backing
4. Refit Their Ship
5. Perhaps another time...

## Option 1 of 5: Minimal Payout.

Button text key: `STH_relic_hunters.702.minimal`

**Tooltip:** *They should be glad for the job! Wretched scum!* (key `STH_relic_hunters.702.minimal_desc`)

### Effects

- **If the following is true:**
  - **Not:** Country flag *"STH_relic_hunters_team_bribes"* is set
- **Then do:**
  - Set country flag *"STH_relic_hunters_team_will_take_bribes"*
- Set country flag *"STH_relic_hunters_team_in_progress"*
- Trigger event [STH_relic_hunters.703](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) after 3 days

### Triggers events

- [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)

### Flags set

`STH_relic_hunters_team_in_progress`, `STH_relic_hunters_team_will_take_bribes`

## Option 2 of 5: Moderate Incentive.

Button text key: `STH_relic_hunters.702.moderate`

**Tooltip:** *Give them a modest sum upon job completion.* (key `STH_relic_hunters.702.moderate_desc`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 25

### Effects

- Small Fixed Latinum Cost: **yes**
- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team_appraisal"* = 5
- Set country flag *"STH_relic_hunters_team_in_progress"*
- Trigger event [STH_relic_hunters.703](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) after 7 days

### Triggers events

- [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)

### Flags set

`STH_relic_hunters_team_in_progress`

## Option 3 of 5: Backing

Button text key: `STH_relic_hunters.702.major`

**Tooltip:** *Half now, half upon job completion.* (key `STH_relic_hunters.702.major_desc`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 50

### Effects

- Gain Latinum -50
- Set country flag *"STH_relic_hunters_team_bribes"*
- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team_appraisal"* = 10
- Set country flag *"STH_relic_hunters_team_in_progress"*
- Trigger event [STH_relic_hunters.703](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) after 7 days

### Triggers events

- [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)

### Flags set

`STH_relic_hunters_team_bribes`, `STH_relic_hunters_team_in_progress`

## Option 4 of 5: Refit Their Ship

Button text key: `STH_relic_hunters.702.ship`

**Tooltip:** *A ship refitted with our latest weapons technologies and stealth devices will massively enhance their chances.* (key `STH_relic_hunters.702.ship_desc`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 100
- **Resource Stockpile Compare:**
  - Resource: Alloys
  - Value: more than 250
- **Resource Stockpile Compare:**
  - Resource: Dilithium
  - Value: more than 25
- **Resource Stockpile Compare:**
  - Resource: Trained Officers
  - Value: more than 100

### Effects

- Gain Latinum -100, Alloys -250, Dilithium -25, Trained Officers -100
- Set country flag *"STH_relic_hunters_team_ship"*
- Set country flag *"STH_relic_hunters_team_bribes"*
- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team_appraisal"* = 25
  - Set variable *"STH_relic_hunters_team_detection"* = 15
- Set country flag *"STH_relic_hunters_team_in_progress"*
- Trigger event [STH_relic_hunters.703](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) after 21 days

### Triggers events

- [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)

### Flags set

`STH_relic_hunters_team_bribes`, `STH_relic_hunters_team_in_progress`, `STH_relic_hunters_team_ship`

## Option 5 of 5: Perhaps another time...

Button text key: `STH_relic_hunters.700.nope`

### Effects

- Gain Latinum +5

## Triggered By (1)

Events that fire this event:

- [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`) - via option 1 "Mercenaries.", option 2 "Infiltrators.", option 3 "Nausicaan Pirates.", option 4 "Orion Raiders.", option 5 "Klingon Warriors.", option 6 "Breen Operatives.", option 7 "Ferengi Negotiators.", option 8 "Yridian Hackers.", option 9 "Human Adventurers."

## Triggers (1)

Events this event fires:

- [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_bribes`, `STH_relic_hunters_team_in_progress`, `STH_relic_hunters_team_ship`, `STH_relic_hunters_team_will_take_bribes`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
