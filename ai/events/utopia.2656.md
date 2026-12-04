# The Séance

- **Type:** Event
- **ID:** `utopia.2656`
- **Listed in:** [Events > utopia](https://www.stnewhorizons.org/ai/events/groups/utopia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2656](https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2656)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `utopia` (faction: generic, category: misc, 102 events)
- **Title:** The Séance (text key `utopia.2656.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_psionics` ([image](https://www.stnewhorizons.org/pictures/psionics.webp))
- **Source file:** `utopia_on_action_events.txt`

## Description

After days of being locked in an hypnotic trance, our psychics in the Conclave of Telepaths have finally managed to open a brief gateway into the Shroud.

Now that we have established an initial psionic link, we will be able to access the Shroud through the Contacts menu in the future. To make any kind of meaningful forays into this realm and meet the beings who dwell there, we will likely have to make use of special psionic emitters to extend our psychic reach. This will consume a tremendous amount of energy.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Shroud**
  - Remember this as target *"the_shroud"*

## Options (1)

1. Time to reach in and see what we find.

## Option 1 of 1: Time to reach in and see what we find.

Button text key: `utopia.2656.a`

### Effects

- Establish Communications No Message: Event Target:The Shroud
- ***Behind the scenes:***
  - Set country flag *"shroud_intro"*
  - Trigger event [utopia.3000](https://www.stnewhorizons.org/ai/events/utopia.3000.md)

### Triggers events

- [The Shroud](https://www.stnewhorizons.org/ai/events/utopia.3000.md) (`utopia.3000`)

### Flags set

`shroud_intro`

## Triggers (1)

Events this event fires:

- [The Shroud](https://www.stnewhorizons.org/ai/events/utopia.3000.md) (`utopia.3000`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Séance](https://www.stnewhorizons.org/ai/events/utopia.2656.md) (`utopia.2656`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Séance](https://www.stnewhorizons.org/ai/events/utopia.2656.md) (`utopia.2656`) <- **this event**
- depth 1: [The Shroud](https://www.stnewhorizons.org/ai/events/utopia.3000.md) (`utopia.3000`)

## Flags set by this event

`shroud_intro`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
