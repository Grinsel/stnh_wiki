# Klingon Civil War

- **Type:** Event
- **ID:** `STH_redemption.53`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.53](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Klingon Civil War (text key `STH_redemption.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Greetings Praetor our chance to fuel the Rebel faction of House Duras has arrived, with all eyes within the Klingon Empire now turning towards the inevitable civil war that our agents have fueled now is the time to provide them with weapons and resources that will forever place them in our debt, so that once they come to power we will have ourselves a new ally eager to turn on the Federation, paving the way for Romulus to come and take her rightful place as rulers of the Alpha-Beta Quadrants.

**Condition** (this text is used if):

- Global flag *"redemption_event_gowron"* is set

## Description variant 2 of 2

Greetings Praetor our chance to fuel the Rebel faction of House of Gowron has arrived, with all eyes within the Klingon Empire now turning towards the inevitable civil war that our agents have fueled now is the time to provide them with weapons and resources that will forever place them in our debt, this means that whatever side wins the upcoming civil war, they will owe the Romulan Star Empire a debt that can only be paid with the blood of our enemies.

**Condition** (this text is used if):

- Global flag *"redemption_event_duras"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"sela"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:RomulanHumanSpecies
    - Name: Sela
    - Gender: Female
    - +24 Set Age
    - +4 Skill
    - Randomize Traits: **no**
    - Custom Description: The half-Human, half-Romulan commander in the Imperial Navy was an extremely important figure in the Empire's covert attempts to destabilize both the Federation and the Klingon Empire.
    - Background Ethic: Xenophobe
    - Background Planet: Event Target:RomulusPlanet
    - **Traits:**
      - Trait: Elite Admiral
      - Trait: Aggressive
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"sela"*
      - Rom Hero Recruit Message: **yes**
      - Change Background Job: Intelligence Officer
      - Change Leader Portrait: CharSela
      - Remember this globally as target *"sela_leader"*
      - Set leader flag *"stnh_hero_leader"*
  - Set country flag *"sela_spawned"*
  - *Log: "Sela Spawned"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 1000`
      - Leader flag *"sela"* is set
  - +50 Add Experience
  - Remember this as target *"sela"*

## Options (3)

1. Provide Max Resources.
2. Provide Normal Resources.
3. Provide Min Resources.

## Option 1 of 3: Provide Max Resources.

Button text key: `STH_redemption.53.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 2500

### Effects

- Massive Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - Set global flag *"redemption_event_support_high"*
- Trigger event [STH_redemption.55](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md) after 25 days
- Trigger event [STH_redemption.54](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_redemption.54](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x5)** if Canon Mode Activated:

### Triggers events

- [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) (`STH_redemption.54`)
- [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md)

### Flags set

`redemption_event_support_high`

## Option 2 of 3: Provide Normal Resources.

Button text key: `STH_redemption.53.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 1500

### Effects

- Gain Energy Credits -1500
- ***Behind the scenes:***
  - Set global flag *"redemption_event_support_medium"*
- Trigger event [STH_redemption.55](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md) after 25 days
- Trigger event [STH_redemption.54](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_redemption.54](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) after 2 days

### Triggers events

- [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) (`STH_redemption.54`)
- [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md)

### Flags set

`redemption_event_support_medium`

## Option 3 of 3: Provide Min Resources.

Button text key: `STH_redemption.53.c`

### Effects

- ***Behind the scenes:***
  - Set global flag *"redemption_event_support_low"*
- Trigger event [STH_redemption.55](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md) after 25 days
- Trigger event [STH_redemption.54](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_redemption.54](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) after 2 days

### Triggers events

- [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) (`STH_redemption.54`)
- [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md)

### Flags set

`redemption_event_support_low`

## Triggers (2)

Events this event fires:

- [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) (`STH_redemption.54`) - from option 1, option 2, option 3
- [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`) <- **this event**
- depth 1: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) (`STH_redemption.54`)
- depth 1: [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md)
- depth 2: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.60.md) (`STH_redemption.60`)
- depth 2: [Fleet Breaches the Blockade](https://www.stnewhorizons.org/ai/events/STH_redemption.66.md) (`STH_redemption.66`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.61.md) (`STH_redemption.61`)
- depth 3: [No sign of any ships](https://www.stnewhorizons.org/ai/events/STH_redemption.65.md) (`STH_redemption.65`)
- depth 4: [Federation agrees to help](https://www.stnewhorizons.org/ai/events/STH_redemption.62.md) (`STH_redemption.62`)
- depth 4: [Federation refuses to help](https://www.stnewhorizons.org/ai/events/STH_redemption.63.md) (`STH_redemption.63`)

## Flags set by this event

`redemption_event_support_high`, `redemption_event_support_low`, `redemption_event_support_medium`, `sela`, `sela_spawned`, `stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
