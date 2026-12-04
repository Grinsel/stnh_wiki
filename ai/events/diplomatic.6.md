# \[From.GetName\] Extradites Commander

- **Type:** Event
- **ID:** `diplomatic.6`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.6](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** \[From.GetName\] Extradites Commander (text key `diplomatic.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_star_yellow` ([image](https://www.stnewhorizons.org/pictures/star_yellow.webp))
- **Source file:** `diplomatic_events.txt`

## Description

After a short period of negotiations, \[broadcasted_insult_leader.GetName\] has been delivered to us for punishment. Having carefully considered what an appropriate punishment for insulting the \[Root.GetSpeciesName\] might be, only death and complete destruction seemed like a suitable option.

Unrepentant into \[broadcasted_insult_leader.GetHerHis\] last moments, the defiant commander's passionate speech about our savage ways was cut short by the airlock closing as the pod was launched at near lightspeed into the heart of \[Root.Capital.StarName\]. The glorious fire that lit the nights of our ancestors will burn away every trace of those who speak ill of them.

## Options (1)

1. No more slanderous \[From.GetRandomSpeciesSound\].

## Option 1 of 1: No more slanderous \[From.GetRandomSpeciesSound\].

Button text key: `diplomatic.6.a`

### Effects

- Small Fixed Influence Reward: **yes**
- **Target "broadcasted insult fleet":**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.4.md) (`diplomatic.4`) - via option 1 "One life is a small price to settle a dispute among millions."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md)
- depth 1: [\[From.From.Owner.GetAdj\] Commander Insults Us](https://www.stnewhorizons.org/ai/events/diplomatic.2.md) (`diplomatic.2`)
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.3.md) (`diplomatic.3`)
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.4.md) (`diplomatic.4`)
- depth 3: [\[From.GetName\] Retires Commander](https://www.stnewhorizons.org/ai/events/diplomatic.5.md) (`diplomatic.5`)
- depth 3: [\[From.GetName\] Defends Commander](https://www.stnewhorizons.org/ai/events/diplomatic.7.md) (`diplomatic.7`)
- depth 3: [\[From.GetName\] Extradites Commander](https://www.stnewhorizons.org/ai/events/diplomatic.6.md) (`diplomatic.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
