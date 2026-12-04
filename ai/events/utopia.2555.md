# Synthetic Transformation

- **Type:** Event
- **ID:** `utopia.2555`
- **Listed in:** [Events > utopia](https://www.stnewhorizons.org/ai/events/groups/utopia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2555](https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2555)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `utopia` (faction: generic, category: misc, 102 events)
- **Title:** Synthetic Transformation (text key `utopia.2550.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_cybernetics` ([image](https://www.stnewhorizons.org/pictures/cybernetics.webp))
- **Source file:** `utopia_on_action_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

In a final act of abandoning their organic roots, the citizens of the \[From.GetName\] have uploaded their neural patterns into synthetic avatars.

This new machine species calls itself the '\[From.GetSpeciesNamePlural\]', and its members are impervious to disease or aging. Just how complete the neural upload process was remains to be seen...

**Condition** (this text is used if):

- **None of these:**
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic

## Description variant 2 of 2

In a final act of depravity that will echo through the ages, the population of the \[From.GetName\] have continued their relentless quest to violate the sanctity of their natural bodies - this time by "uploading" their minds into dead metallic husks.

Oblivious to the fact that they are the product of what can only be described as the mass suicide of an entire civilization, these new soulless machines call themselves the '\[From.GetSpeciesNamePlural\].' They seem intent on maintaining the charade that they are thinking, living beings, such as ourselves.

**Condition** (this text is used if):

- Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic

## Options (2)

1. So be it.
2. We will not be deceived.

## Option 1 of 2: So be it.

Button text key: `utopia.2555.a`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic

## Option 2 of 2: We will not be deceived.

Button text key: `utopia.2555.b`

### Shows if

The option is only shown if:

- Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic

## Triggered By (1)

Events that fire this event:

- [The Synthetic Age](https://www.stnewhorizons.org/ai/events/utopia.2551.md) (`utopia.2551`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Synthetic Age](https://www.stnewhorizons.org/ai/events/utopia.2551.md) (`utopia.2551`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Synthetic Age](https://www.stnewhorizons.org/ai/events/utopia.2551.md) (`utopia.2551`)
- depth 1: [Synthetic Transformation](https://www.stnewhorizons.org/ai/events/utopia.2555.md) (`utopia.2555`) <- **this event**
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/utopia.2556.md) (`utopia.2556`)
- depth 1: [`utopia.2557`](https://www.stnewhorizons.org/ai/events/utopia.2557.md)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/utopia.2558.md) (`utopia.2558`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
