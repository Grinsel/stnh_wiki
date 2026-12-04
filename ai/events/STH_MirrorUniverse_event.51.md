# The Mirror Darkens

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.51`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.51](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.51)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** The Mirror Darkens (text key `STH_MirrorUniverse_event.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `STH_GFX_terran_nx_02_destroyed` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

As the battle against the Tholians progresses, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] of the \[Root.GetName\], anxious to storm the captured starship - 'USS Defiant', according to markings now clearly visible on her hull - orders a strike team to be prepared as soon as possible. Not willing to trust this vitally important mission to any of \[Root.Leader.GetHerHis\] officers, \[Root.GetLeaderName\] joins the squad \[Root.Leader.GetHerHim\]self and beams over to the Defiant.

Shortly after, a small group of Tholian vessels appears from behind the asteroid base. \[Root.GetName\] engages, but before it can eliminate any of the attackers they form up around the Imperial ship and quickly deploy an energy field - the infamous Tholian Web. Despite fierce resistance, \[Root.GetName\] is quickly subdued and destroyed by the Web.

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] and \[Root.Leader.GetHerHis\] strike team are now stranded aboard the Defiant, with nowhere to beam back.

## Options (1)

1. The \[Root.Owner.GetName\] will not be denied!

## Option 1 of 1: The \[Root.Owner.GetName\] will not be denied!

Button text key: `STH_MirrorUniverse_event.51.a`

### Effects

- Trigger event [STH_MirrorUniverse_event.17](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md)

### Triggers events

- [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`)

## Triggers (1)

Events this event fires:

- [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`) <- **this event**
- depth 1: [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`)
- depth 2: [Dented Morale](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.18.md) (`STH_MirrorUniverse_event.18`)
- depth 2: [Disobeyed Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.19.md) (`STH_MirrorUniverse_event.19`)
- depth 3: [Renegade Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.20.md) (`STH_MirrorUniverse_event.20`)
- depth 3: [Alien Hijack](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.30.md) (`STH_MirrorUniverse_event.30`)
- depth 3: [Loyalist Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.25.md) (`STH_MirrorUniverse_event.25`)
- depth 4: [Renegade Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.21.md) (`STH_MirrorUniverse_event.21`)
- depth 4: [Renegade Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.22.md) (`STH_MirrorUniverse_event.22`)
- depth 4: [Renegade Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.23.md) (`STH_MirrorUniverse_event.23`)
- depth 4: [Renegade Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.24.md) (`STH_MirrorUniverse_event.24`)
- depth 4: [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.31.md) (`STH_MirrorUniverse_event.31`)
- depth 4: [Alien Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.32.md) (`STH_MirrorUniverse_event.32`)
- depth 4: [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.33.md) (`STH_MirrorUniverse_event.33`)
- depth 4: [Alien Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.34.md) (`STH_MirrorUniverse_event.34`)
- depth 4: [Loyalist Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.26.md) (`STH_MirrorUniverse_event.26`)
- depth 4: [Loyalist Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.27.md) (`STH_MirrorUniverse_event.27`)
- depth 4: [Loyalist Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.28.md) (`STH_MirrorUniverse_event.28`)
- depth 4: [Loyalist Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.29.md) (`STH_MirrorUniverse_event.29`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
