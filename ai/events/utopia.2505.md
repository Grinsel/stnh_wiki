# \[From.Capital.GetName\] Embraces Cybernetics

- **Type:** Event
- **ID:** `utopia.2505`
- **Listed in:** [Events > utopia](https://www.stnewhorizons.org/ai/events/groups/utopia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2505](https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2505)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `utopia` (faction: generic, category: misc, 102 events)
- **Title:** \[From.Capital.GetName\] Embraces Cybernetics (text key `utopia.2505.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_cybernetics` ([image](https://www.stnewhorizons.org/pictures/cybernetics.webp))
- **Source file:** `utopia_on_action_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Word is leaking out of significant changes taking place within the borders of the \[From.GetName\]. It would appear that they have fully embraced the technology of cybernetics. It is now mandatory for all of their citizens to have basic cybernetics and neural implants installed through surgery.

This has resulted in sweeping changes to their society - reports from \[From.Capital.GetName\] suggest that even simple acts like using an elevator or operating an air car require cybernetic implants now. In fact, the changes to their species have been so significant that they now call themselves the '\[From.GetSpeciesNamePlural\]'.

**Condition** (this text is used if):

- **None of these:**
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic

## Description variant 2 of 2

It would appear that evil has taken root within the \[From.GetName\]. We have received troubling news that the citizens of that star nation are now mutilating their own bodies on a massive scale, installing profane mechanical implants in place of the body parts they were gifted with at birth.

They have even go so far as to rename their species to the '\[From.GetSpeciesNamePlural\]' - yet another sign of their commitment to abandon their origins and embrace the cold soullessness of technology.

**Condition** (this text is used if):

- Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic

## Options (2)

1. Disconcerting.
2. This is an affront to nature.

## Option 1 of 2: Disconcerting.

Button text key: `DISCONCERTING`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic

## Option 2 of 2: This is an affront to nature.

Button text key: `utopia.2505.b`

### Shows if

The option is only shown if:

- Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic

## Triggered By (1)

Events that fire this event:

- [A Cybernetic Revolution](https://www.stnewhorizons.org/ai/events/utopia.2501.md) (`utopia.2501`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [A Cybernetic Revolution](https://www.stnewhorizons.org/ai/events/utopia.2501.md) (`utopia.2501`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A Cybernetic Revolution](https://www.stnewhorizons.org/ai/events/utopia.2501.md) (`utopia.2501`)
- depth 1: [\[From.Capital.GetName\] Embraces Cybernetics](https://www.stnewhorizons.org/ai/events/utopia.2505.md) (`utopia.2505`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
