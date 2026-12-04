# STH_fix.266

- **Type:** Event
- **ID:** `STH_fix.266`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.266](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.266)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Trigger Conditions

The event can only fire if:

- **Any Situation:**
  - Is Situation Type: Klingon Civil War.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Klingon Civil War.
  - Set Situation Locked: **no**
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
  - **Not:** Country flag *"redemption_event_gowron_suggestion"* is set
  - **Not:** Country flag *"redemption_event_duras_suggestion"* is set
- **Then do:**
  - Trigger event [STH_redemption.37](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) after 1 days

## Triggers (1)

Events this event fires:

- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md) <- **this event**
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [The Arbiter Has Spoken](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) (`STH_redemption.39`)
- depth 3: [Gowron the Heir to the Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.40.md) (`STH_redemption.40`)
- depth 3: [Duras Heir to the Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.41.md) (`STH_redemption.41`)
- depth 2: [Explosion Rocks the Chamber!](https://www.stnewhorizons.org/ai/events/STH_redemption.24.md) (`STH_redemption.24`)
- depth 2: [No Evidence Found](https://www.stnewhorizons.org/ai/events/STH_redemption.26.md) (`STH_redemption.26`)
- depth 2: [Duras finds K'Ehleyr alone](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) (`STH_redemption.29`)
- depth 2: [Right of Vengance](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) (`STH_redemption.30`)
- depth 2: [Duras Emerges Victorious](https://www.stnewhorizons.org/ai/events/STH_redemption.32.md) (`STH_redemption.32`)
- depth 3: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.38.md) (`STH_redemption.38`)
- depth 3: [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.22.md) (`STH_redemption.22`)
- depth 3: [Investigate the Bombing](https://www.stnewhorizons.org/ai/events/STH_redemption.25.md) (`STH_redemption.25`)
- depth 3: [Bomb Explodes](https://www.stnewhorizons.org/ai/events/STH_redemption.34.md) (`STH_redemption.34`)
- depth 3: [Bomb Explodes at UFP-Klingon Conference](https://www.stnewhorizons.org/ai/events/STH_redemption.35.md) (`STH_redemption.35`)
- depth 3: [Evidence against Duras](https://www.stnewhorizons.org/ai/events/STH_redemption.28.md) (`STH_redemption.28`)
- depth 3: [Worf Emerges Victorious](https://www.stnewhorizons.org/ai/events/STH_redemption.31.md) (`STH_redemption.31`)
- depth 4: [Discommendation](https://www.stnewhorizons.org/ai/events/STH_redemption.33.md) (`STH_redemption.33`)
- depth 4: [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.20.md) (`STH_redemption.20`)
- depth 4: [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.21.md) (`STH_redemption.21`)
- depth 4: [Duras Dead](https://www.stnewhorizons.org/ai/events/STH_redemption.36.md) (`STH_redemption.36`)
- depth 4: [Evidence Found](https://www.stnewhorizons.org/ai/events/STH_redemption.27.md) (`STH_redemption.27`)
- depth 4: [Duras Heir to the Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.42.md) (`STH_redemption.42`)
- depth 5: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.56.md) (`STH_redemption.56`)
- depth 6: [Klingon Empire Decends into Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.57.md) (`STH_redemption.57`)
- depth 6: [Klingon Empire Decends into Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.58.md) (`STH_redemption.58`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
