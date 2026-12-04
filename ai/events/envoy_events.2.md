# Translation Software Malfunction

- **Type:** Event
- **ID:** `envoy_events.2`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.2](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** Translation Software Malfunction (text key `envoy_events.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_assembly_fight` ([image](https://www.stnewhorizons.org/pictures/assembly_fight.webp))
- **Source file:** `envoy_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

It appears that a mischievous third party was able to hack into the translation software of our envoy to the \[From.GetName\], \[event_envoy.GetName\], so that \[event_envoy.GetHerHis\] magnanimous platitudes instead became vicious insults that left none unscathed - not least their \[From.GetRulerTitle\], who was declared to be a "vile \[ruler_species.GetNameInsult\]".

Although the malfunction was swiftly uncovered, the \[From.GetSpeciesNamePlural\] were not amused at the incident and have lodged an official complaint at the inappropriate behavior of our envoy.

**Condition** (this text is used if):

- **The source:**
  - Country flag *"envoy_insult_taken"* is set

## Description variant 2 of 2

It appears that a mischievous third party was able to hack into the translation software of our envoy to the \[From.GetName\], \[event_envoy.GetName\], so that \[event_envoy.GetHerHis\] magnanimous platitudes instead became vicious insults that left none unscathed - not least their \[From.GetRulerTitle\], who was declared to be a "vile \[ruler_species.GetNameInsult\]".

Fortunately, the malfunction was swiftly uncovered and the \[From.GetSpeciesNamePlural\] took the incident with a sense of humor. Indeed, recordings of the "inappropriate \[Root.GetAdj\] envoy" are circulating widely, causing much mirth among their people.

**Condition** (this text is used if):

- **The source:**
  - Country flag *"envoy_insult_laughed_at"* is set

## Options (2)

1. Unfortunate.
2. A noble contribution to \[From.GetAdj\] society.

## Option 1 of 2: Unfortunate.

Button text key: `UNFORTUNATE`

### Shows if

The option is only shown if:

- **The source:**
  - Country flag *"envoy_insult_taken"* is set

### Effects

- **The source:**
  - Apply opinion modifier *"opinion_envoy_insult_taken"* towards The root scope

## Option 2 of 2: A noble contribution to \[From.GetAdj\] society.

Button text key: `envoy_events.2.B`

### Shows if

The option is only shown if:

- **The source:**
  - Country flag *"envoy_insult_laughed_at"* is set

### Effects

- **The source:**
  - Apply opinion modifier *"opinion_envoy_insult_laughed_at"* towards The root scope

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The source:**
    - Remove country flag *"envoy_insult_taken"*
    - Remove country flag *"envoy_insult_laughed_at"*

## Triggered By (1)

Events that fire this event:

- [Insulting \[envoy_source.GetAdj\] Envoy](https://www.stnewhorizons.org/ai/events/envoy_events.1.md) (`envoy_events.1`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Insulting \[envoy_source.GetAdj\] Envoy](https://www.stnewhorizons.org/ai/events/envoy_events.1.md) (`envoy_events.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Insulting \[envoy_source.GetAdj\] Envoy](https://www.stnewhorizons.org/ai/events/envoy_events.1.md) (`envoy_events.1`)
- depth 1: [Translation Software Malfunction](https://www.stnewhorizons.org/ai/events/envoy_events.2.md) (`envoy_events.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
