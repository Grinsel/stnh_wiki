# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1505`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1505](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1505)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1505.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

The Noble Houses are powerful and wealthy familys, but they lack the historical tradition and ancestory of the Great Houses.

Promoting a Noble House will elevate their status to one of the Great Houses of the Empire and secure their loyalty and service , however it may cause friction with the old established Great Houses.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Pop Faction:**
  - **Where:**
    - Is Pop Faction Type: Sth Klingon Ho Dgor
  - Remember this as target *"promote_dgor"*
- **Random Pop Faction:**
  - **Where:**
    - Is Pop Faction Type: Sth Klingon Ho Mowga
  - Remember this as target *"promote_mowga"*
- **Random Pop Faction:**
  - **Where:**
    - Is Pop Faction Type: Sth Klingon Ho Tkuvma
  - Remember this as target *"promote_tkuvma"*
- **Random Pop Faction:**
  - **Where:**
    - Is Pop Faction Type: Sth Klingon Ho Gorkon
  - Remember this as target *"promote_gorkon"*
- **Random Pop Faction:**
  - **Where:**
    - Is Pop Faction Type: Sth Klingon Ho Kmpec
  - Remember this as target *"promote_kmpec"*
- **Random Pop Faction:**
  - **Where:**
    - Is Pop Faction Type: Sth Klingon Ho Vrag
  - Remember this as target *"promote_vrag"*
- **Random Pop Faction:**
  - **Where:**
    - Is Pop Faction Type: Sth Klingon Ho Targesh
  - Remember this as target *"promote_targesh"*
- **Random Pop Faction:**
  - **Where:**
    - Is Pop Faction Type: Sth Klingon Ho Ktohmaag
  - Remember this as target *"promote_ktohmaag"*
- **Random Pop Faction:**
  - **Where:**
    - Is Pop Faction Type: Sth Klingon Ho Palkar
  - Remember this as target *"promote_palkar"*
- **Random Pop Faction:**
  - **Where:**
    - Is Pop Faction Type: Sth Klingon Ho Noggra
  - Remember this as target *"promote_noggra"*
- **Random Pop Faction:**
  - **Where:**
    - Is Pop Faction Type: Sth Klingon Ho Kruge
  - Remember this as target *"promote_kruge"*

## Options (12)

1. Promote House D'Ghor.
2. Promote House Mowga.
3. Promote House T'Kuvma.
4. Promote House Gorkon.
5. Promote House K'Mpec.
6. Promote House Vrag.
7. Promote House Targesh.
8. Promote House K'Toh-maag.
9. Promote House Palkar.
10. Promote House Noggra.
11. Promote House Kruge.
12. Back.

## Option 1 of 12: Promote House D'Ghor.

Button text key: `STH_klingon_mechanics.1505.a`

### Shows if

The option is only shown if:

- Target "promote dgor" exists

### Effects

- Set country flag *"promote_dgor"* (2 days)
- Trigger event [STH_klingon_mechanics.1506](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md)

### Triggers events

- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`)

### Flags set

`promote_dgor`

## Option 2 of 12: Promote House Mowga.

Button text key: `STH_klingon_mechanics.1505.b`

### Shows if

The option is only shown if:

- Target "promote mowga" exists

### Effects

- Set country flag *"promote_mowga"* (2 days)
- Trigger event [STH_klingon_mechanics.1506](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md)

### Triggers events

- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`)

### Flags set

`promote_mowga`

## Option 3 of 12: Promote House T'Kuvma.

Button text key: `STH_klingon_mechanics.1505.c`

### Shows if

The option is only shown if:

- Target "promote tkuvma" exists

### Effects

- Set country flag *"promote_tkuvma"* (2 days)
- Trigger event [STH_klingon_mechanics.1506](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md)

### Triggers events

- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`)

### Flags set

`promote_tkuvma`

## Option 4 of 12: Promote House Gorkon.

Button text key: `STH_klingon_mechanics.1505.d`

### Shows if

The option is only shown if:

- Target "promote gorkon" exists

### Effects

- Set country flag *"promote_gorkon"* (2 days)
- Trigger event [STH_klingon_mechanics.1506](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md)

### Triggers events

- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`)

### Flags set

`promote_gorkon`

## Option 5 of 12: Promote House K'Mpec.

Button text key: `STH_klingon_mechanics.1505.e`

### Shows if

The option is only shown if:

- Target "promote kmpec" exists

### Effects

- Set country flag *"promote_kmpec"* (2 days)
- Trigger event [STH_klingon_mechanics.1506](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md)

### Triggers events

- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`)

### Flags set

`promote_kmpec`

## Option 6 of 12: Promote House Vrag.

Button text key: `STH_klingon_mechanics.1505.f`

### Shows if

The option is only shown if:

- Target "promote vrag" exists

### Effects

- Set country flag *"promote_vrag"* (2 days)
- Trigger event [STH_klingon_mechanics.1506](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md)

### Triggers events

- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`)

### Flags set

`promote_vrag`

## Option 7 of 12: Promote House Targesh.

Button text key: `STH_klingon_mechanics.1505.g`

### Shows if

The option is only shown if:

- Target "promote targesh" exists

### Effects

- Set country flag *"promote_targesh"* (2 days)
- Trigger event [STH_klingon_mechanics.1506](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md)

### Triggers events

- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`)

### Flags set

`promote_targesh`

## Option 8 of 12: Promote House K'Toh-maag.

Button text key: `STH_klingon_mechanics.1505.h`

### Shows if

The option is only shown if:

- Target "promote ktohmaag" exists

### Effects

- Set country flag *"promote_ktohmaag"* (2 days)
- Trigger event [STH_klingon_mechanics.1506](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md)

### Triggers events

- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`)

### Flags set

`promote_ktohmaag`

## Option 9 of 12: Promote House Palkar.

Button text key: `STH_klingon_mechanics.1505.i`

### Shows if

The option is only shown if:

- Target "promote palkar" exists

### Effects

- Set country flag *"promote_palkar"* (2 days)
- Trigger event [STH_klingon_mechanics.1506](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md)

### Triggers events

- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`)

### Flags set

`promote_palkar`

## Option 10 of 12: Promote House Noggra.

Button text key: `STH_klingon_mechanics.1505.j`

### Shows if

The option is only shown if:

- Target "promote noggra" exists

### Effects

- Set country flag *"promote_noggra"* (2 days)
- Trigger event [STH_klingon_mechanics.1506](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md)

### Triggers events

- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`)

### Flags set

`promote_noggra`

## Option 11 of 12: Promote House Kruge.

Button text key: `STH_klingon_mechanics.1505.k`

### Shows if

The option is only shown if:

- Target "promote kruge" exists

### Effects

- Set country flag *"promote_kruge"* (2 days)
- Trigger event [STH_klingon_mechanics.1506](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md)

### Triggers events

- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`)

### Flags set

`promote_kruge`

## Option 12 of 12: Back.

Button text key: `STH_klingon_mechanics.1504.z`

### Effects

- Trigger event [STH_klingon_mechanics.1010](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)

## Triggered By (1)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - via option 6 "Promote a Noble House."

## Triggers (2)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - from option 12
- [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1505.md) (`STH_klingon_mechanics.1505`) <- **this event**

## Flags set by this event

`promote_dgor`, `promote_gorkon`, `promote_kmpec`, `promote_kruge`, `promote_ktohmaag`, `promote_mowga`, `promote_noggra`, `promote_palkar`, `promote_targesh`, `promote_tkuvma`, `promote_vrag`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
