# Unknown Probe

- **Type:** Event
- **ID:** `STH_federation_story.2208`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2208](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2208)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Unknown Probe (text key `STH_federation_story.2208.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe1` ([image](https://www.stnewhorizons.org/pictures/whaleProbe1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The vessel first encountered in the \[whaleProbeSpawnSystem.GetName\] system has now entered the Sol System. As hails are transmitted, the probe appears to spring to life. A signal is returned from the vessel of immense power. Initially the system's computers are unable to translate the transmission, until a team of biologists based in the Caribbean on Earth are able to identify the composition of the message as bearing a striking similarity to the sound patterns used by a number of now extinct species of Earth whales.

The strength of the signal registers almost off the scale, with Starfleet Tactical alarmed by the potential capabilities of the probe should it prove hostile.

**Condition** (this text is used if):

- **Not:** Country flag *"whale_probe_communicated"* is set

## Description variant 2 of 3

The vessel first encountered in the \[whaleProbeSpawnSystem.GetName\] system has now entered the Sol System. Signs of its previous hostility are absent, though it has now set a course for Earth.

**Condition** (this text is used if):

- Country flag *"whale_probe_communicated"* is set
- **Target "whale probe country":**
  - Is Hostile: Root

## Description variant 3 of 3

The vessel first encountered in the \[whaleProbeSpawnSystem.GetName\] system has now entered the Sol System. It still does not respond intelligibly to hails, and it appears to have set a direct course for Earth.

**Condition** (this text is used if):

- Country flag *"whale_probe_communicated"* is set
- **Target "whale probe country":**
  - **Not:** Is Hostile: Root

## Options (3)

1. Attempt to hail the vessel again.
2. Keep hailing frequencies open.
3. Red alert, weapons online!

## Option 1 of 3: Attempt to hail the vessel again.

Button text key: `STH_federation_story.2208.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"whale_probe_communicated"* is set

### Effects

- ***Behind the scenes:***
  - **Target "whale probe country":**
    - **Set Faction Hostility:**
      - Become hostile towards no
  - Trigger event [STH_federation_story.2206](https://www.stnewhorizons.org/ai/events/STH_federation_story.2206.md) after 2 days

### Triggers events

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2206.md) (`STH_federation_story.2206`)

## Option 2 of 3: Keep hailing frequencies open.

Button text key: `STH_federation_story.2208.b`

### Shows if

The option is only shown if:

- Country flag *"whale_probe_communicated"* is set
- **Target "whale probe country":**
  - **Not:** Is Hostile: Root

### Effects

- ***Behind the scenes:***
  - **Target "whale probe country":**
    - **Set Faction Hostility:**
      - Become hostile towards no

## Option 3 of 3: Red alert, weapons online!

Button text key: `STH_federation_story.2208.c`

### Effects

- ***Behind the scenes:***
  - **Target "whale probe country":**
    - **Set Faction Hostility:**
      - Become hostile towards yes

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.2207`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2207.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2206.md) (`STH_federation_story.2206`) - from option 1

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md)
- depth 2: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`)
- depth 3: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md) (`STH_federation_story.2204`)
- depth 4: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2205.md) (`STH_federation_story.2205`)
- depth 5: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2206.md) (`STH_federation_story.2206`)
- depth 6: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2208.md) (`STH_federation_story.2208`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
