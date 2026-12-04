# Klingon House Politics

- **Type:** Event
- **ID:** `STH_klingon_houses.3016`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3016](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3016)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** Klingon House Politics (text key `STH_klingon_houses.3015.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Honorable Chancellor \[Root.GetRulerName\], my House, the noble \[great_house_accuser.GetName\] accuses the foul \[great_house_defender.GetName\] of causing us insult, during the last banquet in the Great Hall of Kahless one of their warriors was overheard by many Nobles referring to our great and noble house as weak and pathetic. Had we heard this insult at the time the fool would no longer be breathing, however we demand our honour satisfied.

## Description variant 2 of 4

Honorable Chancellor \[Root.GetRulerName\], my House, the honourable \[great_house_accuser.GetName\] wishes to make you aware that \[great_house_defender.GetName\] stands accused of stealing from us. We caught one of their servants stealing from our weapons store. That servant no longer lives to tell the tale of their foolishness, but their house must pay.

## Description variant 3 of 4

My Lord it was agreed under sworn oath that \[great_house_defender.GetName\] would stand by us in a battle against pirates attacking our trading lanes. However, they left my House \[great_house_accuser.GetName\] to tackle these pirates without the aid of their fleets. My Lord \[great_house_accuser.GetName\] was victorious in glorious combat, but we wish revenge on these cowards.

## Description variant 4 of 4

Lord Chancellor, it is with deep regret that I must report a daughter of \[great_house_accuser.GetName\] has married a miserable petaQ son of \[great_house_defender.GetName\], this union was carried out without our blessing and whilst a Klingon woman may marry as she pleases, our daughter would surely not act in such a manner, unless some foul trickery was in play.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- **Count Subject:**
  - Count: at least 3

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **25:**
    - Set country flag *"STH_klingon_houses.3016_insult"* (5 days)
  - **25:**
    - Set country flag *"STH_klingon_houses.3016_stole"* (5 days)
  - **25:**
    - Set country flag *"STH_klingon_houses.3016_refused"* (5 days)
  - **25:**
    - Set country flag *"STH_klingon_houses.3016_married"* (5 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
  - Remember this as target *"great_house_defender"*
  - Set country flag *"great_house_defender"* (5 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 5`
      - **Opinion Level:**
        - Who: Event Target:Great House Defender
        - Level: at most neutral
  - Remember this as target *"great_house_accuser"*
  - Set country flag *"great_house_accuser"* (5 days)

## Options (3)

1. We shall attempt a discussion with both sides.
2. Force \[great_house_accuser.GetName\] to apologise.
3. Force \[great_house_defender.GetName\] to apologise.

## Option 1 of 3: We shall attempt a discussion with both sides.

Button text key: `STH_klingon_houses.3016.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 4500

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- Gain Unity -4500
- **Randomly choose one of:**
  - **90:**
    - Trigger event [STH_klingon_houses.3017](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3017.md) after 2 days
  - **10:**
    - Trigger event [STH_klingon_houses.3018](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3018.md) after 2 days

### Triggers events

- [House Conflict Resolved](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3017.md) (`STH_klingon_houses.3017`)
- [House Conflict Remains](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3018.md) (`STH_klingon_houses.3018`)

### Flags set

`great_house_flavour_cooldown`

## Option 2 of 3: Force \[great_house_accuser.GetName\] to apologise.

Button text key: `STH_klingon_houses.3016.b`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - Gain Unity -50, Alloys -70
  - Apply opinion modifier *"opinion_minor_family_insult"* towards Target "great house defender"
  - Apply opinion modifier *"opinion_house_sided_against_us"* towards Target "klingon empire"
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - Gain Unity +50, Alloys +70
  - Apply opinion modifier *"opinion_house_sided_with_us"* towards Target "klingon empire"
  - **Set Relation Flag:**
    - Who: Event Target:Great House Accuser
    - Flag: HouseFeud
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - +10 Add Loyalty

### Flags set

`great_house_flavour_cooldown`

## Option 3 of 3: Force \[great_house_defender.GetName\] to apologise.

Button text key: `STH_klingon_houses.3016.c`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - Gain Unity -500, Alloys -700
  - Set country flag *"house_forced_apology"* (360 days)
  - Apply opinion modifier *"opinion_minor_family_insult"* towards Target "great house accuser"
  - Apply opinion modifier *"opinion_house_forced_to_apologise"* towards Target "klingon empire"
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - Gain Unity +500, Alloys +700
  - Apply opinion modifier *"opinion_med_house_honour"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - +25 Add Loyalty

### Flags set

`great_house_flavour_cooldown`, `house_forced_apology`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [House Conflict Resolved](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3017.md) (`STH_klingon_houses.3017`) - from option 1
- [House Conflict Remains](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3018.md) (`STH_klingon_houses.3018`) - from option 1

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`)
- depth 3: [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3016.md) (`STH_klingon_houses.3016`) <- **this event**

## Flags set by this event

`great_house_accuser`, `great_house_defender`, `great_house_flavour_cooldown`, `house_forced_apology`, `STH_klingon_houses.3016_insult`, `STH_klingon_houses.3016_married`, `STH_klingon_houses.3016_refused`, `STH_klingon_houses.3016_stole`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
