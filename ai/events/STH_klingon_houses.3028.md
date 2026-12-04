# STH_klingon_houses.3028.name

- **Type:** Event
- **ID:** `STH_klingon_houses.3028`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3028](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3028)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** STH_klingon_houses.3028.name (as shown in the wiki's event list; text key `STH_klingon_houses.3028.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingon_warrior_fight` ([image](https://www.stnewhorizons.org/pictures/klingon_warrior_fight.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Following a fierce battle between the champions from both houses, the winner is announced as \[great_house_accuser.GetName\] emerges victorious from the fight. Their leader suffering life-changing wounds, but the clear victor.

With the win, this matter should be considered closed.

## Description variant 2 of 4

Following a fierce battle between the champions from both houses, the winner is announced as \[great_house_accuser.GetName\] emerges victorious from the fight. However this victory has come at a high cost with the death of the House champion.

As this was ritual combat any injury or death is to be embraced as the warriors have earnt their place in Sto-Vo-Kor, the Empire considers this matter finished.

## Description variant 3 of 4

Following a fierce battle between the champions from both houses, the winner is announced as \[great_house_accuser.GetName\] emerges victorious from the fight. Both champions emerge bloody and full of the glory of battle. \[great_house_accuser.GetName\] champion walks away from the battle as the victor for both their personal honour and that of their house.

## Description variant 4 of 4

Following a fierce battle between the champions from both houses, the winner is announced as \[great_house_accuser.GetName\] his opponent lying dead on the floor, felled by a swing of a mighty Bat'leth. There can be no finer death for a Klingon warrior than one in combat.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **33:**
    - **Modifier:**
      - `factor = 10`
      - **Target "great house accuser.ruler":**
        - Has Total Skill: more than 3
    - Set country flag *"STH_klingon_houses.3028_ok"* (5 days)
  - **30:**
    - **Modifier:**
      - `factor = 2`
      - **Target "great house accuser.ruler":**
        - Has Total Skill: more than 2
    - Set country flag *"STH_klingon_houses.3028_wounded"* (5 days)
  - **3:**
    - **Modifier:**
      - `factor = 4`
      - **Target "great house accuser.ruler":**
        - +1 Has Total Skill
    - Set country flag *"STH_klingon_houses.3028_killed"* (5 days)
  - **33:**
    - **Modifier:**
      - `factor = 5`
      - **Target "great house accuser.ruler":**
        - +1 Has Total Skill
    - Set country flag *"STH_klingon_houses.3028_slew"* (5 days)

## Options (4)

1. The matter is resolved.
2. A fine warrior gave their life today.
3. This matter is closed.
4. A warriors death.

## Option 1 of 4: The matter is resolved.

Button text key: `STH_klingon_houses.3021.a`

### Shows if

The option is only shown if:

- Country flag *"STH_klingon_houses.3021_ok"* is set

### Effects

- **Random Subject:**
  - **Where:**
    - Country flag *"great_house_accuser"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - +500 Add Experience

## Option 2 of 4: A fine warrior gave their life today.

Button text key: `STH_klingon_houses.3021.b`

### Shows if

The option is only shown if:

- Country flag *"STH_klingon_houses.3021_wounded"* is set

### Effects

- **Random Subject:**
  - **Where:**
    - Country flag *"great_house_accuser"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Gain trait: **Maimed**

## Option 3 of 4: This matter is closed.

Button text key: `STH_klingon_houses.3021.c`

### Shows if

The option is only shown if:

- Country flag *"STH_klingon_houses.3021_killed"* is set

### Effects

- **Random Subject:**
  - **Where:**
    - Country flag *"great_house_accuser"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - **Kill leader:**
      - Show Notification: **yes**
  - Apply opinion modifier *"opinion_killed_leader_dishonourable_combat"* towards Target "great house defender"
  - **Set Relation Flag:**
    - Who: Event Target:Great House Defender
    - Flag: HouseFeud
- **Random Subject:**
  - **Where:**
    - Country flag *"great_house_defender"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - +600 Add Experience

## Option 4 of 4: A warriors death.

Button text key: `STH_klingon_houses.3021.d`

### Shows if

The option is only shown if:

- Country flag *"STH_klingon_houses.3021_slew"* is set

### Effects

- **Random Subject:**
  - **Where:**
    - Country flag *"great_house_defender"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - **Kill leader:**
      - Show Notification: **yes**
  - Apply opinion modifier *"opinion_killed_leader_dishonourable_combat"* towards Target "great house accuser"
  - **Set Relation Flag:**
    - Who: Event Target:Great House Accuser
    - Flag: HouseFeud
- **Random Subject:**
  - **Where:**
    - Country flag *"great_house_accuser"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - +700 Add Experience

## Triggered By (1)

Events that fire this event:

- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3027.md) (`STH_klingon_houses.3027`) - via option 2 "This matter should be solved in battle."

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`)
- depth 3: [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3027.md) (`STH_klingon_houses.3027`)
- depth 5: [STH_klingon_houses.3028.name](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3028.md) (`STH_klingon_houses.3028`) <- **this event**

## Flags set by this event

`STH_klingon_houses.3028_killed`, `STH_klingon_houses.3028_ok`, `STH_klingon_houses.3028_slew`, `STH_klingon_houses.3028_wounded`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
