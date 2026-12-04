# Incoming Transmission

- **Type:** Event
- **ID:** `utopia.2556`
- **Listed in:** [Events > utopia](https://www.stnewhorizons.org/ai/events/groups/utopia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2556](https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2556)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `utopia` (faction: generic, category: misc, 102 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `utopia_on_action_events.txt`

## Description

Attention, denizens of the galaxy.

The rumors you have heard are true. We have abandoned the flawed organic containers that imprisoned our minds, and embraced the future.

With minimal data loss, all of our citizens have uploaded their neural patterns into new synthetic avatars. These superior platforms will serve us much better than the flesh constructs we have abandoned.

Do not be alarmed by our new appearance! Although we may be stronger, faster, more intelligent and immune to aging, rest assured that we are still the same beings as we were before.

## Options (4)

1. Synthetic avatars... Fascinating.
2. These soulless machines are nothing like us.
3. We will dismantle their new synthetic forms!
4. We shall see.

## Option 1 of 4: Synthetic avatars... Fascinating.

Button text key: `utopia.2556.a`

### Shows if

The option is only shown if:

- Has **Fanatic Materialist** ethic OR Has **Materialist** ethic
- **Not:** Is at war with The source

## Option 2 of 4: These soulless machines are nothing like us.

Button text key: `utopia.2556.b`

### Shows if

The option is only shown if:

- Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic
- **Not:** Is at war with The source

## Option 3 of 4: We will dismantle their new synthetic forms!

Button text key: `utopia.2556.c`

### Shows if

The option is only shown if:

- Is at war with The source

## Option 4 of 4: We shall see.

Button text key: `utopia.2556.d`

### Shows if

The option is only shown if:

- **None of these:**
  - Is at war with The source
  - Has **Fanatic Materialist** ethic
  - Has **Materialist** ethic
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic

## Triggered By (1)

Events that fire this event:

- [The Synthetic Age](https://www.stnewhorizons.org/ai/events/utopia.2551.md) (`utopia.2551`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Synthetic Age](https://www.stnewhorizons.org/ai/events/utopia.2551.md) (`utopia.2551`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Synthetic Age](https://www.stnewhorizons.org/ai/events/utopia.2551.md) (`utopia.2551`)
- depth 1: [Synthetic Transformation](https://www.stnewhorizons.org/ai/events/utopia.2555.md) (`utopia.2555`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/utopia.2556.md) (`utopia.2556`) <- **this event**
- depth 1: [`utopia.2557`](https://www.stnewhorizons.org/ai/events/utopia.2557.md)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/utopia.2558.md) (`utopia.2558`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
