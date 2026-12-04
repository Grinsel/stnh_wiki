# Klingon House Politics

- **Type:** Event
- **ID:** `STH_klingon_houses.3010`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3010](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** Klingon House Politics (text key `STH_klingon_houses.3010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

My Chancellor, I come before you representing \[great_house_defender.GetName\], our house was dishonoured by those foul rogues of \[great_house_accuser.GetName\] ! During a visit to our noble lands one of their warriors attacked one of our prize hunting Targs causing the beast some distress.

We ask that you handle the matter.

## Description variant 2 of 3

My Chancellor, I come before you representing \[great_house_defender.GetName\], our house was dishonoured by those foul petaQ of \[great_house_accuser.GetName\] ! Their inability to control the warriors under their control resulted in a brawl which caused considerable damage to our property.

We demand justice for our house.

## Description variant 3 of 3

My Chancellor, I come before you representing \[great_house_defender.GetName\], our house honur has been besmirched by \[great_house_accuser.GetName\] ! Whilst in our presence they insulted our beloved house matriarch, referring to her as 'looking like the behind of a Targ'.

They are lucky we did not slay them on the spot, instead we seek the council's judgement.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- **Count Subject:**
  - Count: at least 3
- **Count Subject:**
  - Count: at least 2
  - **Where:**
    - Is Great House Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **33:**
    - Set country flag *"STH_klingon_houses.3010_targ"* (5 days)
  - **33:**
    - Set country flag *"STH_klingon_houses.3010_fighting"* (5 days)
  - **33:**
    - Set country flag *"STH_klingon_houses.3010_ugly"* (5 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
  - Remember this as target *"great_house_defender"*
  - Set country flag *"great_house_defender"* (5 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Not:** Is the same as Target "great house defender"
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 5`
      - **Opinion Level:**
        - Who: Event Target:Great House Defender
        - Level: at most neutral
  - Remember this as target *"great_house_accuser"*
  - Set country flag *"great_house_accuser"* (5 days)

## Options (5)

1. We shall negotiate a suitable outcome.
2. \[great_house_accuser.GetName\] shall apologise.
3. You will let this matter end now.
4. Deal with this matter yourselves.
5. Punish both Houses.

## Option 1 of 5: We shall negotiate a suitable outcome.

Button text key: `STH_klingon_houses.3010.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 250

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- Gain Unity -250
- **Randomly choose one of:**
  - **80:**
    - Trigger event [STH_klingon_houses.3011](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3011.md) after 2 days
  - **20:**
    - Trigger event [STH_klingon_houses.3012](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3012.md) after 2 days

### Triggers events

- [House Conflict Resolved](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3011.md) (`STH_klingon_houses.3011`)
- [House Conflict Remains](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3012.md) (`STH_klingon_houses.3012`)

### Flags set

`great_house_flavour_cooldown`

## Option 2 of 5: \[great_house_accuser.GetName\] shall apologise.

Button text key: `STH_klingon_houses.3010.b`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - Gain Unity -50, Alloys -70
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

## Option 3 of 5: You will let this matter end now.

Button text key: `STH_klingon_houses.3010.c`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - Gain Unity -50, Alloys -70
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

## Option 4 of 5: Deal with this matter yourselves.

Button text key: `STH_klingon_houses.3010.d`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- Large Fixed Influence Reward: **yes**
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "great house accuser"
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "great house defender"

### Flags set

`great_house_flavour_cooldown`

## Option 5 of 5: Punish both Houses.

Button text key: `STH_klingon_houses.3010.e`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- Gain Influence +100, Unity +100, Alloys +300, Energy Credits +50
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - **Randomly choose one of:**
    - **50:**
      - Apply opinion modifier *"opinion_minor_family_insult"* towards Target "great house accuser"
    - **50:**
      - Apply opinion modifier *"opinion_medium_family_insult"* towards Target "great house accuser"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - -10 Add Loyalty
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - **Randomly choose one of:**
    - **50:**
      - Apply opinion modifier *"opinion_minor_family_insult"* towards Target "great house defender"
    - **50:**
      - Apply opinion modifier *"opinion_medium_family_insult"* towards Target "great house defender"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - -15 Add Loyalty
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **None of these:**
      - Country flag *"great_house_defender"* is set
      - Country flag *"great_house_accuser"* is set
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - +10 Add Loyalty

### Flags set

`great_house_flavour_cooldown`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [House Conflict Resolved](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3011.md) (`STH_klingon_houses.3011`) - from option 1
- [House Conflict Remains](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3012.md) (`STH_klingon_houses.3012`) - from option 1

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`)
- depth 3: [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3010.md) (`STH_klingon_houses.3010`) <- **this event**

## Flags set by this event

`great_house_accuser`, `great_house_defender`, `great_house_flavour_cooldown`, `STH_klingon_houses.3010_fighting`, `STH_klingon_houses.3010_targ`, `STH_klingon_houses.3010_ugly`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
