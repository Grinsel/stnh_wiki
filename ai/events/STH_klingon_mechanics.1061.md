# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1061`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1061](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1061)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1042.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

nuqneH my \[Root.GetRulerTitle\]! I am \[house_leader.GetRulerName\] of the \[great_house_name.GetName\]. What is it that the High Council wants from us?

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_house_levy_select"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"house_leader"*
  - Remember this as target *"great_house_name"*

## Options (7)

1. Demand a small levy.
2. Demand a medium levy.
3. Demand a large levy.
4. Provide a small resource gift.
5. Provide a medium resource gift.
6. Provide a large resource gift.
7. Back.

## Option 1 of 7: Demand a small levy.

Button text key: `STH_klingon_mechanics.1050.a`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 150
- **For any country where:**
  - Country flag *"klingon_house_levy_select"* is set
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1000
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: at least 1000
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1000

### Effects

- Custom Gui: STH Yellow Option
- Large Fixed Influence Cost: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_house_levy_select"* is set
  - Apply opinion modifier *"opinion_house_small_levy_taken"* towards Target "klingon empire"
  - Set country flag *"great_house_cooldown"* (720 days)
  - Gain Energy Credits -1000, Minerals -1000, Alloys -1000
  - Apply modifier **"The Klingon High Council has imposed a small tax on this house for the good of the Empire."** for 720 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Medium Economy Bundle: **yes**

### Flags set

`great_house_cooldown`

## Option 2 of 7: Demand a medium levy.

Button text key: `STH_klingon_mechanics.1050.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 250
- **For any country where:**
  - Country flag *"klingon_house_levy_select"* is set
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 3000
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: at least 3000
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 3000

### Shows if

The option is only shown if:

- **Not:** Country flag *"great_house_cooldown"* is set

### Effects

- Custom Gui: STH Yellow Option
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_house_levy_select"* is set
  - Apply opinion modifier *"opinion_house_medium_levy_taken"* towards Target "klingon empire"
  - Set country flag *"great_house_cooldown"* (800 days)
  - Gain Energy Credits -3000, Minerals -3000, Alloys -3000
  - Apply modifier **"The Klingon High Council has imposed a medium tax on this house for the good of the Empire, but at the cost of the loyalty of this house."** for 720 days
- Huge Fixed Influence Cost: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Large Economy Bundle: **yes**

### Flags set

`great_house_cooldown`

## Option 3 of 7: Demand a large levy.

Button text key: `STH_klingon_mechanics.1050.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 250
- **For any country where:**
  - Country flag *"klingon_house_duras"* is set
  - **Not:** Country flag *"great_house_cooldown"* is set
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 5000
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: at least 5000
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 5000

### Effects

- Custom Gui: STH Yellow Option
- Massive Fixed Influence Cost: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_house_levy_select"* is set
  - Apply opinion modifier *"opinion_house_large_levy_taken"* towards Target "klingon empire"
  - Set country flag *"great_house_cooldown"* (900 days)
  - Gain Energy Credits -5000, Minerals -5000, Alloys -5000
  - Apply modifier **"The Klingon High Council has imposed a heavy tax on this house for the good of the Empire, but at a high cost of the loyalty of this house."** for 720 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Huge Economy Bundle: **yes**

### Flags set

`great_house_cooldown`

## Option 4 of 7: Provide a small resource gift.

Button text key: `STH_klingon_mechanics.1050.d`

### Requires

The option can only be picked if:

- **For any country where:**
  - Country flag *"klingon_house_levy_select"* is set
  - **Not:** Country flag *"great_house_cooldown"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1000
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: at least 1000
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1000

### Effects

- Custom Gui: STH Yellow Option
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_house_levy_select"* is set
  - Apply opinion modifier *"opinion_house_small_levy_given"* towards Target "klingon empire"
  - Set country flag *"great_house_received_gift"* (3 days)
  - Set country flag *"great_house_cooldown"* (720 days)
  - Medium Economy Bundle: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Gain Energy Credits -1000, Minerals -1000, Alloys -1000
- **Pick a random country:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Not:** Country flag *"klingon_house_levy_select"* is set
  - **Randomly choose one of:**
    - **80:**
    - **20:**
      - Apply opinion modifier *"opinion_rival_house_given_levy"* towards Target "great house name"
      - Apply opinion modifier *"opinion_house_unfairly_gave_another_house_levy"* towards Target "klingon empire"
      - **Add Trust:**
        - `amount = -25`
        - Who: Event Target:Klingon Empire

### Flags set

`great_house_cooldown`, `great_house_received_gift`

## Option 5 of 7: Provide a medium resource gift.

Button text key: `STH_klingon_mechanics.1050.e`

### Requires

The option can only be picked if:

- **For any country where:**
  - Country flag *"klingon_house_levy_select"* is set
  - **Not:** Country flag *"great_house_cooldown"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 3000
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: at least 3000
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 3000

### Effects

- Custom Gui: STH Yellow Option
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_house_levy_select"* is set
  - Apply opinion modifier *"opinion_house_medium_levy_given"* towards Target "klingon empire"
  - Set country flag *"great_house_received_gift"* (3 days)
  - Set country flag *"great_house_cooldown"* (720 days)
  - Large Economy Bundle: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Gain Energy Credits -3000, Minerals -3000, Alloys -3000
- **Pick a random country:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Not:** Country flag *"klingon_house_levy_select"* is set
  - **Randomly choose one of:**
    - **60:**
    - **40:**
      - Apply opinion modifier *"opinion_rival_house_given_levy"* towards Target "great house name"
      - Apply opinion modifier *"opinion_house_unfairly_gave_another_house_levy"* towards Target "klingon empire"
      - **Add Trust:**
        - `amount = -25`
        - Who: Event Target:Klingon Empire

### Flags set

`great_house_cooldown`, `great_house_received_gift`

## Option 6 of 7: Provide a large resource gift.

Button text key: `STH_klingon_mechanics.1050.f`

### Requires

The option can only be picked if:

- **For any country where:**
  - Country flag *"klingon_house_levy_select"* is set
  - **Not:** Country flag *"great_house_cooldown"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 5000
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: at least 5000
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 5000

### Effects

- Custom Gui: STH Yellow Option
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_house_levy_select"* is set
  - Apply opinion modifier *"opinion_house_large_levy_given"* towards Target "klingon empire"
  - Set country flag *"great_house_received_gift"* (3 days)
  - Set country flag *"great_house_cooldown"* (900 days)
  - Huge Economy Bundle: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Gain Energy Credits -5000, Minerals -5000, Alloys -5000
- **Pick a random country:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Not:** Country flag *"klingon_house_levy_select"* is set
  - **Randomly choose one of:**
    - **40:**
    - **60:**
      - Apply opinion modifier *"opinion_rival_house_given_levy"* towards Target "great house name"
      - Apply opinion modifier *"opinion_house_unfairly_gave_another_house_levy"* towards Target "klingon empire"
      - **Add Trust:**
        - `amount = -25`
        - Who: Event Target:Klingon Empire

### Flags set

`great_house_cooldown`, `great_house_received_gift`

## Option 7 of 7: Back.

Button text key: `STH_klingon_mechanics.1050.z`

### Effects

- Trigger event [STH_klingon_mechanics.1042](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_house_levy_select"* is set
  - Remove country flag *"klingon_house_levy_select"*

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md) (`STH_klingon_mechanics.1042`)

## Triggered By (1)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md) (`STH_klingon_mechanics.1042`) - via option 12 "Summon House K'Mpec.", option 13 "Summon House D'Ghor.", option 14 "Summon House T'Kuvma.", option 15 "Summon House Mowga.", option 16 "Summon House Gorkon.", option 17 "Summon House K'Toh-maag.", option 18 "Summon House Kruge.", option 19 "Summon House Vrag.", option 20 "Summon House Palkar.", option 21 "Summon House Noggra.", option 22 "Summon House Targesh."

## Triggers (1)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md) (`STH_klingon_mechanics.1042`) - from option 7

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md) (`STH_klingon_mechanics.1042`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1061.md) (`STH_klingon_mechanics.1061`) <- **this event**

## Flags set by this event

`great_house_cooldown`, `great_house_received_gift`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
