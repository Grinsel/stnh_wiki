# sth_pulse.105

- **Type:** Event
- **ID:** `sth_pulse.105`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.105](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_pulse_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Minor Country: OR Is Medium Country: OR Has valid civic: **Domestic Focus**
- Is independent
- Is not an Assimilator
- Is Undine Empire: **no**
- Is AI-controlled
- **None of these:**
  - Country type is **Extradimensional**
  - Country type is **Extradimensional 2**
  - Country type is **Extradimensional 3**
  - Country type is **Portal Holder**
  - Country flag *"unbidden"* is set
  - Country flag *"andromeda_invaders"* is set
  - Country flag *"andromeda_vanguard_attack_country"* is set
- **Not:** Country flag *"recentDemotion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - **Not:** Is the same as The root scope
  - Trigger event [sth_pulse.106](https://www.stnewhorizons.org/ai/events/sth_pulse.106.md) after 2 days
- Set Country Type: Fail text
- **If the following is true:**
  - Has valid civic: **Domestic Focus**
- **Then do:**
  - Force Remove Civic: Domestic Focus
- Set country flag *"recentPromotion"* (720 days)
- +0.0005 Create Fleet From Naval Cap
- Gain Minerals +2000, Alloys +2000, Energy Credits +2000, Food +1000, Supplies +1000, Influence +100, Unity +250, Trained Officers +100, Dilithium +50

## Triggers (1)

Events this event fires:

- [\[From.GetName\] Expansionism](https://www.stnewhorizons.org/ai/events/sth_pulse.106.md) (`sth_pulse.106`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_pulse.105`](https://www.stnewhorizons.org/ai/events/sth_pulse.105.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_pulse.105`](https://www.stnewhorizons.org/ai/events/sth_pulse.105.md) <- **this event**
- depth 1: [\[From.GetName\] Expansionism](https://www.stnewhorizons.org/ai/events/sth_pulse.106.md) (`sth_pulse.106`)

## Flags set by this event

`recentPromotion`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
