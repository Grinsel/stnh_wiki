# V'Ger and \[vger_scientist.GetName\] vanish!

- **Type:** Event
- **ID:** `STH_federation_story.3017`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3017](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3017)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** V'Ger and \[vger_scientist.GetName\] vanish! (text key `STH_federation_story.3017.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vgerprobe7` ([image](https://www.stnewhorizons.org/pictures/vger_probe6.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The chamber is filled with a flash of blinding white light and the crew finds themselves back on the bridge of their starship, but without \[vger_scientist.GetName\]. It appears that true to its word V'Ger and \[vger_scientist.GetName\] have become one and departed together having completed its mission.

As a parting gift it appears a vast quantity of data has been transferred into our data stores at Jupiter Station.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"vger_probe_country"* is set
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"vger_probe_fleet"* is set
    - Destroy Fleet: This
  - Destroy country: yes

## Options (1)

1. We must defend Earth.

## Option 1 of 1: We must defend Earth.

Button text key: `STH_federation_story.3016.a`

### Effects

- Set country flag *"vger_probe_crisis_resolved_peacefully"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"vger_scientist"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"vger_leader"* is set
  - +350 Add Experience
- **Randomly choose one of:**
  - **10:**
    - **Medium Scaling Research Reward:**
      - Research Type: Engineering Research
  - **10:**
    - **Medium Scaling Research Reward:**
      - Research Type: Physics Research
  - **10:**
    - **Medium Scaling Research Reward:**
      - Research Type: Society Research

### Flags set

`vger_probe_crisis_resolved_peacefully`

## Triggered By (1)

Events that fire this event:

- [The avatar of V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3011.md) (`STH_federation_story.3011`) - via option 5 "\[vger_scientist.GetName\] offers to merge with V'Ger to complete it's mission."

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md)
- depth 2: [Mysterious Vessel Detected](https://www.stnewhorizons.org/ai/events/STH_federation_story.3001.md) (`STH_federation_story.3001`)
- depth 3: [`STH_federation_story.3003`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3003.md)
- depth 4: [`STH_federation_story.3005`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md)
- depth 5: [We have rendezvoused with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3007.md) (`STH_federation_story.3007`)
- depth 6: [Docked with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md) (`STH_federation_story.3008`)
- depth 7: [Into the belly of the beast](https://www.stnewhorizons.org/ai/events/STH_federation_story.3010.md) (`STH_federation_story.3010`)
- depth 8: [The avatar of V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3011.md) (`STH_federation_story.3011`)
- depth 9: [V'Ger and \[vger_scientist.GetName\] vanish!](https://www.stnewhorizons.org/ai/events/STH_federation_story.3017.md) (`STH_federation_story.3017`) <- **this event**

## Flags set by this event

`vger_probe_crisis_resolved_peacefully`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
