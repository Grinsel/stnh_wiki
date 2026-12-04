# Klingon House Politics

- **Type:** Event
- **ID:** `STH_klingon_houses.3015`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3015](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3015)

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

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Honorable Chancellor \[Root.GetRulerName\], my House, the noble \[great_house_defender.GetName\] stands falsely accused of behaving with complete dishonour whilst attending a gathering hosted by \[great_house_accuser.GetName\]. They accuse one of our second sons of getting drunk and in an inebriated state causing a fire and significant property damage.

This blatant falsehood cannot go un-answered.

## Description variant 2 of 2

Honorable Chancellor \[Root.GetRulerName\], my House, the noble \[great_house_defender.GetName\] stands falsely accused of behaving with complete dishonour whilst attending a gathering hosted by \[great_house_accuser.GetName\]. They accuse one of our cousins of insulting one of their children's honour.

Whilst this Klingon is no beauty, they are not worthy of our contempt.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- **Count Subject:**
  - Count: at least 3

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
    - Set country flag *"STH_klingon_houses.3015_fire"* (5 days)
  - **59:**
    - Set country flag *"STH_klingon_houses.3015_rude"* (5 days)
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

## Options (4)

1. Real warriors settle such feuds with bloodwine.
2. Force \[great_house_accuser.GetName\] to apologise.
3. You will let this matter end now.
4. This is not worthy of our time.

## Option 1 of 4: Real warriors settle such feuds with bloodwine.

Button text key: `STH_klingon_houses.3015.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 250
- Has Supplies: Amount: more than 2500

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- Gain Unity -250
- Gain Supplies -2500
- Apply opinion modifier *"opinion_drank_problems_away"* towards Target "great house accuser"
- Apply opinion modifier *"opinion_drank_problems_away"* towards Target "great house defender"
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - Apply opinion modifier *"opinion_drank_problems_away"* towards Target "great house accuser"
  - Apply opinion modifier *"opinion_drank_problems_away"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - +25 Add Loyalty
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - Apply opinion modifier *"opinion_drank_problems_away"* towards Target "great house defender"
  - Apply opinion modifier *"opinion_drank_problems_away"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - +25 Add Loyalty

### Flags set

`great_house_flavour_cooldown`

## Option 2 of 4: Force \[great_house_accuser.GetName\] to apologise.

Button text key: `STH_klingon_houses.3015.b`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - Gain Unity -50, Alloys -70
  - **Randomly choose one of:**
    - **30:**
    - **70:**
      - Apply opinion modifier *"opinion_house_forced_to_apologise"* towards Target "great house defender"
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - Gain Unity +50, Alloys +70
  - Apply opinion modifier *"opinion_house_sided_with_us"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - +10 Add Loyalty

### Flags set

`great_house_flavour_cooldown`

## Option 3 of 4: You will let this matter end now.

Button text key: `STH_klingon_houses.3010.c`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - Gain Unity -50, Alloys -70
  - **Randomly choose one of:**
    - **30:**
    - **70:**
      - Apply opinion modifier *"opinion_house_forced_to_apologise"* towards Target "great house accuser"
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - Gain Unity +50, Alloys +70
  - Apply opinion modifier *"opinion_house_sided_with_us"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - +10 Add Loyalty

### Flags set

`great_house_flavour_cooldown`

## Option 4 of 4: This is not worthy of our time.

Button text key: `STH_klingon_houses.3015.d`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- Large Fixed Influence Reward: **yes**
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - **Randomly choose one of:**
    - **20:**
      - Apply opinion modifier *"opinion_medium_family_insult"* towards Target "great house accuser"
    - **80:**
      - Apply opinion modifier *"opinion_minor_family_insult"* towards Target "great house accuser"
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - **Randomly choose one of:**
    - **20:**
      - Apply opinion modifier *"opinion_medium_family_insult"* towards Target "great house defender"
    - **80:**
      - Apply opinion modifier *"opinion_minor_family_insult"* towards Target "great house defender"

### Flags set

`great_house_flavour_cooldown`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`)
- depth 3: [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3015.md) (`STH_klingon_houses.3015`) <- **this event**

## Flags set by this event

`great_house_accuser`, `great_house_defender`, `great_house_flavour_cooldown`, `STH_klingon_houses.3015_fire`, `STH_klingon_houses.3015_rude`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
