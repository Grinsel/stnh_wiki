# A Hush Descends

- **Type:** Event
- **ID:** `manifesti.30`
- **Listed in:** [Events > factions](https://www.stnewhorizons.org/ai/events/groups/factions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=factions&selectedEvent=manifesti.30](https://www.stnewhorizons.org/events.html?namespace=factions&selectedEvent=manifesti.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `factions` (faction: generic, category: misc, 7 events)
- **Title:** A Hush Descends (text key `manifesti.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `capital_scope`
- **Picture:** `GFX_evt_galactic_senate` ([image](https://www.stnewhorizons.org/pictures/galactic_senate.webp))
- **Source file:** `faction_events.txt`

## Description

The buzz surrounding The Manifesti faction has quietened, fading as quickly as the arrival of protests which started it. Some activists we spoke to claimed their motivations ranged from pure satire to conscientious objection.

Attendance at galleries and museums has never been higher, but the public gaze has already moved on to newer, controversial groups of artists. We will continue to sift through the data gathered during this strange moment in \[root.GetAdj\] cultural history.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **None of the following:**
    - **Any Pop Faction:**
      - Is Pop Faction Type: Manifesti
  - **Any Pop Faction:**
    - Is Pop Faction Type: Manifesti
    - Faction Approval: fewer than 0.35
- **Not:** Country flag *"manifesti_decline"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"manifesti_decline"*
- **Every Owned Pop Group:**
  - **Where:**
    - **Any one of:**
      - Has **Egalitarian** ethic
      - Has **Fanatic Egalitarian** ethic
      - Has **Xenophile** ethic
      - Has **Fanatic Xenophile** ethic
      - Has **Pacifist** ethic
      - Has **Fanatic Pacifist** ethic
  - Set Pop Group Flag: Manifesti Bored

## Options (2)

1. Life goes on, apparently.
2. Fleeting whimsy.

## Option 1 of 2: Life goes on, apparently.

Button text key: `manifesti.30.a`

### Effects

- Apply modifier **"Dreams Become Manifesti"** for 2880 days
- Massive Fixed Society Reward: **yes**
- End event chain: *"manifesti_chain"*

## Option 2 of 2: Fleeting whimsy.

Button text key: `manifesti.30.b`

### Effects

- **Exclusive Trigger:**
  - Is Authoritarian OR Is Militarist OR Is Xenophobe
- Apply modifier **"Dreams Become Manifesti"** for 1440 days
- Massive Fixed Society Reward: **yes**
- End event chain: *"manifesti_chain"*

## Flags set by this event

`manifesti_decline`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
