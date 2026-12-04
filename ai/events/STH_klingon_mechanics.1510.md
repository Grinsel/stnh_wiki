# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1510`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1510](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1510)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1510.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

Feuds between the Empire and the Great Houses rob all involved of a chance for glory and honour, we should look to end the discord between the High Council and one of our Great Houses.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**
- Has Active Tradition: Great House Traditions Finished

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Country type is **Great House**
    - **Opinion Level:**
      - Who: Event Target:Klingon Empire
      - Level: fewer than neutral
  - Remember this as target *"angry_house_01"*
- **Random Subject:**
  - **Where:**
    - Country type is **Great House**
    - **None of these:**
      - Target "angry house 01" exists AND Is the same as Target "angry house 01"
    - **Opinion Level:**
      - Who: Event Target:Klingon Empire
      - Level: fewer than neutral
  - Remember this as target *"angry_house_02"*
- **Random Subject:**
  - **Where:**
    - Country type is **Great House**
    - **None of these:**
      - Target "angry house 01" exists AND Is the same as Target "angry house 01"
      - Target "angry house 02" exists AND Is the same as Target "angry house 02"
    - **Opinion Level:**
      - Who: Event Target:Klingon Empire
      - Level: fewer than neutral
  - Remember this as target *"angry_house_03"*

## Options (4)

1. Mend the relationship with \[angry_house_01.GetName\].
2. Mend the relationship with \[angry_house_02.GetName\].
3. Mend the relationship with \[angry_house_03.GetName\].
4. Back.

## Option 1 of 4: Mend the relationship with \[angry_house_01.GetName\].

Button text key: `STH_klingon_mechanics.1510.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 1000
- Has Influence: Amount: at least 500

### Shows if

The option is only shown if:

- Target "angry house 01" exists

### Effects

- Gain Unity -1000, Influence -500
- Set country flag *"tr_great_houses_finish_cooldown"* (3600 days)
- **Target "angry house 01":**
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a small dishonour
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a small dishonour
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a medium dishonour
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a medium dishonour
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a large dishonour
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a large dishonour
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Empire Sided against Us
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Empire Sided against Us
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Large insult to our honour
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Large insult to our honour
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Empire led us to defeat
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Empire led us to defeat
  - Add Large House Loyalty: **yes**

### Flags set

`tr_great_houses_finish_cooldown`

## Option 2 of 4: Mend the relationship with \[angry_house_02.GetName\].

Button text key: `STH_klingon_mechanics.1510.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 1000
- Has Influence: Amount: at least 500

### Shows if

The option is only shown if:

- Target "angry house 02" exists

### Effects

- Gain Unity -1000, Influence -500
- Set country flag *"tr_great_houses_finish_cooldown"* (3600 days)
- **Target "angry house 02":**
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a small dishonour
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a small dishonour
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a medium dishonour
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a medium dishonour
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a large dishonour
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a large dishonour
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Empire Sided against Us
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Empire Sided against Us
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Large insult to our honour
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Large insult to our honour
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Empire led us to defeat
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Empire led us to defeat
  - Add Large House Loyalty: **yes**

### Flags set

`tr_great_houses_finish_cooldown`

## Option 3 of 4: Mend the relationship with \[angry_house_03.GetName\].

Button text key: `STH_klingon_mechanics.1510.c`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 1000
- Has Influence: Amount: at least 500

### Shows if

The option is only shown if:

- Target "angry house 03" exists

### Effects

- Gain Unity -1000, Influence -500
- Set country flag *"tr_great_houses_finish_cooldown"* (3600 days)
- **Target "angry house 03":**
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a small dishonour
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a small dishonour
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a medium dishonour
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a medium dishonour
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a large dishonour
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a large dishonour
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Empire Sided against Us
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Empire Sided against Us
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Large insult to our honour
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Large insult to our honour
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Empire led us to defeat
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Empire led us to defeat
  - Add Large House Loyalty: **yes**

### Flags set

`tr_great_houses_finish_cooldown`

## Option 4 of 4: Back.

Button text key: `STH_klingon_mechanics.1504.z`

### Effects

- Trigger event [STH_klingon_mechanics.1010](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)

## Triggered By (1)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - via option 7 "Repair relationship with House."

## Triggers (1)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - from option 4

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1510.md) (`STH_klingon_mechanics.1510`) <- **this event**

## Flags set by this event

`tr_great_houses_finish_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
