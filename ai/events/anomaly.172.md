# Down Below

- **Type:** Event
- **ID:** `anomaly.172`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.172](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.172)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Down Below (text key `anomaly.172.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_outpost` ([image](https://www.stnewhorizons.org/pictures/outpost.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

There is something unusual about the research outpost on \[From.From.From.GetName\]. The structure itself is commonplace enough - a temporary shelter erected against the harsh elements, allowing surface-level planetary study for a limited time before it wears down and conditions become untenable - but it is situated on top of a rocky formation poking through the sea of ice that covers the planet.

The crew of the \[Root.GetName\] found an intricate system of caves and narrow passages leading into this mountain, accessible from inside the research outpost.

In one of the larger cavern-halls, they found the desiccated remains of the outpost's original staff. This contingent of \[Root.Owner.GetSpeciesAdj\] researchers had originally been dispatched elsewhere, but evidently diverted to this uninhabited and hostile planet to set up shop.

Of course, the self-proclaimed "exile" is now nowhere to be found. The \[Root.GetName\] has launched one of its escape pods, transporting the bodies of the deceased back to \[Root.Owner.Capital.GetName\].

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

## Triggered By (1)

Events that fire this event:

- [The Exile](https://www.stnewhorizons.org/ai/events/anomaly.170.md) (`anomaly.170`) - via option 1 "Out of the question. Search every nook and cranny of that outpost."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The Exile](https://www.stnewhorizons.org/ai/events/anomaly.170.md) (`anomaly.170`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Exile](https://www.stnewhorizons.org/ai/events/anomaly.170.md) (`anomaly.170`)
- depth 1: [Cold and Empty](https://www.stnewhorizons.org/ai/events/anomaly.171.md) (`anomaly.171`)
- depth 1: [Down Below](https://www.stnewhorizons.org/ai/events/anomaly.172.md) (`anomaly.172`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
