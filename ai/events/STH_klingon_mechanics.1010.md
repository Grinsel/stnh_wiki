# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1010`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1010](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

Qapla', \[Root.GetRulerTitle\]. I am gin'tak'tIn \[gin_tak_tIn.GetName\], overseer of the day to day bureaucracy that would be beneath the attention of a great leader such as yourself.

As you know, the High Council is comprised of the representatives of the most powerful houses and headed by yourself, the \[Root.GetRulerTitle\].

The Council is charged with overseeing the welfare of the \[Root.GetName\] and its citizens, meeting here in the Great Hall on \[Root.Capital.GetName\].

What matters do you wish addressed in this session of the High Council?

## Trigger Conditions

The event can only fire if:

- **Not:** Has policy: *"twoyearly_OFF"*
- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Ensure Gin Tak TIn Exists: **yes**
- **For every country:**
  - **Where:**
    - Is Great House Country: **yes**
  - **Remove Opinion Modifier:**
    - Who: Event Target:Klingon Empire
    - Modifier: Our Rival

## Options (8)

1. Arrange succession of Chancellorship.
2. Promote to the Imperial Navy.
3. Mediate a feud.
4. Administer war levies.
5. Manage House Shipyards.
6. Promote a Noble House.
7. Repair relationship with House.
8. End the Council session.

## Option 1 of 8: Arrange succession of Chancellorship.

Button text key: `STH_klingon_mechanics.1010.a`

### Requires

The option can only be picked if:

- **Not:** Country flag *"recent_klingon_council_ruler"* is set

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1600](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md)

### Triggers events

- [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)

## Option 2 of 8: Promote to the Imperial Navy.

Button text key: `STH_klingon_mechanics.1010.b`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1020](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1020.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1020.md) (`STH_klingon_mechanics.1020`)

## Option 3 of 8: Mediate a feud.

Button text key: `STH_klingon_mechanics.1010.c`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1030](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1030.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1030.md) (`STH_klingon_mechanics.1030`)

## Option 4 of 8: Administer war levies.

Button text key: `STH_klingon_mechanics.1010.d`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1042](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md) (`STH_klingon_mechanics.1042`)

## Option 5 of 8: Manage House Shipyards.

Button text key: `STH_klingon_mechanics.1010.e`

### Requires

The option can only be picked if:

- **Not:** Country flag *"klingon_house_missing_shipyards_cooldown"* is set

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1504](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1504.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1504.md) (`STH_klingon_mechanics.1504`)

## Option 6 of 8: Promote a Noble House.

Button text key: `STH_klingon_mechanics.1010.f`

### Requires

The option can only be picked if:

- **Not:** Country flag *"noble_house_promotion_cooldown"* is set

### Shows if

The option is only shown if:

- Has Active Tradition: Noble Descent

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1505](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1505.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1505.md) (`STH_klingon_mechanics.1505`)

## Option 7 of 8: Repair relationship with House.

Button text key: `STH_klingon_mechanics.1010.g`

### Requires

The option can only be picked if:

- **Not:** Country flag *"tr_great_houses_finish_cooldown"* is set

### Shows if

The option is only shown if:

- Has Active Tradition: Great House Traditions Finished

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1510](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1510.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1510.md) (`STH_klingon_mechanics.1510`)

## Option 8 of 8: End the Council session.

Button text key: `STH_klingon_mechanics.1010.z`

### Effects

- Custom Gui: STH Yellow Option

## Triggered By (11)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1011.md) (`STH_klingon_mechanics.1011`) - via option 7 "Back."
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1020.md) (`STH_klingon_mechanics.1020`) - via option 5 "Back."
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md) (`STH_klingon_mechanics.1021`) - via option 5 "Back."
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1030.md) (`STH_klingon_mechanics.1030`) - via option 5 "Back."
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1040.md) (`STH_klingon_mechanics.1040`) - via option 3 "Back."
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1504.md) (`STH_klingon_mechanics.1504`) - via option 5 "Back."
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1505.md) (`STH_klingon_mechanics.1505`) - via option 12 "Back."
- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`) - via option 2 "Back."
- [Commision a new House Shipyard](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md) (`STH_klingon_mechanics.1507`) - via option 8 "Back."
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1510.md) (`STH_klingon_mechanics.1510`) - via option 4 "Back."
- [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`) - via option 20 "Back."

## Triggers (7)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1020.md) (`STH_klingon_mechanics.1020`) - from option 2
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1030.md) (`STH_klingon_mechanics.1030`) - from option 3
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md) (`STH_klingon_mechanics.1042`) - from option 4
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1504.md) (`STH_klingon_mechanics.1504`) - from option 5
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1505.md) (`STH_klingon_mechanics.1505`) - from option 6
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1510.md) (`STH_klingon_mechanics.1510`) - from option 7
- [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
