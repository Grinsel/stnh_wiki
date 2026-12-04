# Second Chance

- **Type:** Event
- **ID:** `STH_secondChance_event.1`
- **Listed in:** [Events > STH_secondChance_event](https://www.stnewhorizons.org/ai/events/groups/sth-secondchance-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_secondChance_event&selectedEvent=STH_secondChance_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_secondChance_event&selectedEvent=STH_secondChance_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_secondChance_event` (faction: generic, category: anomaly, 9 events)
- **Title:** Second Chance (text key `STH_secondChance_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_secondChances1` ([image](https://www.stnewhorizons.org/pictures/secondChances1.webp))
- **Source file:** `STH_anomaly_secondChance.txt`

## Description

Eight years ago, Chief Science Officer \[transporterClone.GetName\] was stationed at this outpost, barely managing to beam off the research station with the last personnel on the ground before an ionic disruption cut off the transporter connection.

The disruption field has finally abated for a few days, allowing the crew of the \[Root.GetName\] to retrieve a wealth of scientific data left behind in the evacuation.

As the away team searches for a computer terminal, they notice signs that someone has been living here. \[transporterClone.GetName\] detects life signs on \[transporterClone.GetHerHis\] tricorder and moves to investigate the signal.

Suddenly, a voice cries out and \[transporterClone.GetSheHe\] dashes into the room, phaser at ready and comes upon a person that looks exactly like \[transporterClone.GetHerHim\].

After a few moments of shock, the person explains that \[transporterClone.GetSheHe\] was trapped on the research station after a failed transport attempt eight years ago.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Owner Species
    - Name:
    - +2 Skill
    - **Traits:**
      - Trait: Cautious
      - Trait: Trickster
  - **The newly created leader:**
    - Remember this as target *"transporterClone"*
    - Exile leader as: transporterClone

## Options (3)

1. This must be some trick, lock \[transporterClone.GetHerHim\] up in the brig!
2. We will not be fooled by a shapeshifter, set phasers to kill!
3. Beam \[transporterClone.GetHerHim\] up to sickbay so we can validate these claims.

## Option 1 of 3: This must be some trick, lock \[transporterClone.GetHerHim\] up in the brig!

Button text key: `STH_secondChance_event.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_secondChance_event.2](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.2.md) after 4 days

### Triggers events

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.2.md) (`STH_secondChance_event.2`)

## Option 2 of 3: We will not be fooled by a shapeshifter, set phasers to kill!

Button text key: `STH_secondChance_event.1.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Fanatic Militarist** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Is Changeling Empire: **no**

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_secondChance_event.3](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.3.md) after 4 days

### Triggers events

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.3.md) (`STH_secondChance_event.3`)

## Option 3 of 3: Beam \[transporterClone.GetHerHim\] up to sickbay so we can validate these claims.

Button text key: `STH_secondChance_event.1.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_secondChance_event.4](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.4.md) after 1 days

### Triggers events

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.4.md) (`STH_secondChance_event.4`)

## Triggers (3)

Events this event fires:

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.2.md) (`STH_secondChance_event.2`) - from option 1
- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.3.md) (`STH_secondChance_event.3`) - from option 2
- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.4.md) (`STH_secondChance_event.4`) - from option 3

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`) <- **this event**
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.2.md) (`STH_secondChance_event.2`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.3.md) (`STH_secondChance_event.3`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.4.md) (`STH_secondChance_event.4`)
- depth 2: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.5.md) (`STH_secondChance_event.5`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.6.md) (`STH_secondChance_event.6`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.7.md) (`STH_secondChance_event.7`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.8.md) (`STH_secondChance_event.8`)
- depth 4: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.9.md) (`STH_secondChance_event.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
