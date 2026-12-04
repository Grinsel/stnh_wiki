# The Probability Conundrum

- **Type:** Event
- **ID:** `anomaly.4060`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4060](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4060)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Probability Conundrum (text key `anomaly.4060.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_star_yellow` ([image](https://www.stnewhorizons.org/pictures/star_yellow.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

We have gotten a report from Science Officer \[Root.GetLeaderName\]. It seems that a... ceramic container is circling the star \[From.GetName\]. Most peculiar.

It should obviously not be there, yet somehow it has managed to find its way into a close orbit.

A Special Project can be issued to investigate the container and try to deduce how it ended up there.

## Options (3)

1. A conundrum worth investigating.
2. All questions don't have worthwhile answers.
3. Surely this is a sign of the divine.

## Option 1 of 3: A conundrum worth investigating.

Button text key: `anomaly.4060.a`

### Effects

- **Enable special project:**
  - Name: Improbable Ceramics
  - Owner: Root
  - Location: From

## Option 2 of 3: All questions don't have worthwhile answers.

Button text key: `anomaly.4060.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Has **Fanatic Spiritualist** ethic
    - Has **Spiritualist** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 6`
    - `min = 40`
    - `max = 100`

## Option 3 of 3: Surely this is a sign of the divine.

Button text key: `anomaly.4060.spirit.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 12`
    - `min = 80`
    - `max = 175`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
