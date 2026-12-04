# Down the Drain

- **Type:** Event
- **ID:** `anomaly.3070`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3070](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3070)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Down the Drain (text key `anomaly.3070.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_black_hole` ([image](https://www.stnewhorizons.org/pictures/black_hole.webp))
- **Source file:** `anomaly_events_4.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The readings originate from a small metal pod; Science Officer \[Root.GetLeaderName\] has determined it to be a lifeboat of ancient and alien make.

Evidently caught on the outskirts of the black hole's gravity well eons ago, at an angle just short of a slingshot maneuver - whether this was the intent or happenstance is difficult to judge - and the pod's automated thrusters have been fighting its descent to the event horizon ever since. It is now too close to the horizon to salvage.

\[Root.GetLeaderName\]'s report ends abruptly, and the crew of the \[Root.GetName\] communicate that the Science Officer appears shaken and deeply troubled by the tragic fate of the lifeboat.

**Condition** (this text is used if):

- **Hidden:Owner:**
  - **Not:** Has authority type **Machine Intelligence**

## Description variant 2 of 2

The readings originate from a small metal pod; Science Officer \[Root.GetLeaderName\] has determined it to be a lifeboat of ancient and alien make.

Evidently caught on the outskirts of the black hole's gravity well eons ago, at an angle just short of a slingshot maneuver - whether this was the intent or happenstance is difficult to judge - and the pod's automated thrusters have been fighting its descent to the event horizon ever since. It is now too close to the horizon to salvage.

\[Root.GetLeaderName\]'s report ends abruptly, and the crew of the \[Root.GetName\] communicate that the Science Officer appears deeply affected by this new data, as it has significantly altered the \[Root.GetName\]'s risk assessment statistics and survival rate predictions.

**Condition** (this text is used if):

- **Hidden:Owner:**
  - Has authority type **Machine Intelligence**

## Options (1)

1. Understandable.

## Option 1 of 1: Understandable.

Button text key: `anomaly.3070.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
- **The leader:**
  - Gain trait: **Paranoid**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
