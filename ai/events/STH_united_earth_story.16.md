# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.16`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.16](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseKessick1` ([image](https://www.stnewhorizons.org/pictures/expanseKessick1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

After weeks of fruitless searching in the Expanse, Captain \[xindi_probe_leader.GetName\] has found \[xindi_probe_leader.GetHerHis\] first clue - the owner of a Trellium mining station claims to employ a Xindi labourer and would be willing to arrange a meeting, for a price.

One of the Xindi worker's fingers is provided as evidence - an unfortunate mining accident apparently - which provokes more questions. The organic residue from the probe that attacked \[Root.Capital.GetName\] shares a number of genetic markers in common with those from the finger, however they appear to be from separate though related species.

That the Xindi may not be a single species confuses the investigation.

Captain \[xindi_probe_leader.GetName\] convenes with the Enterprise's senior staff to decide on how to proceed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- End event chain: *"xindi_event_chain"*

## Options (3)

1. Use MACOs to abduct Xindi worker.
2. Meet with the Xindi worker.
3. Offer to purchase Xindi worker's contract.

## Option 1 of 3: Use MACOs to abduct Xindi worker.

Button text key: `STH_united_earth_story.16.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.18](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.18.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.18.md) (`STH_united_earth_story.18`)

## Option 2 of 3: Meet with the Xindi worker.

Button text key: `STH_united_earth_story.16.a`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: more than 24
- **Resource Stockpile Compare:**
  - Resource: Minerals
  - Value: more than 24

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.17](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md)
  - Set country flag *"delphicExpeditionStarted"*
- Gain Energy Credits -25, Minerals -25

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)

### Flags set

`delphicExpeditionStarted`

## Option 3 of 3: Offer to purchase Xindi worker's contract.

Button text key: `STH_united_earth_story.16.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: more than 249
- **Resource Stockpile Compare:**
  - Resource: Minerals
  - Value: more than 249

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.19](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.19.md)
  - Set country flag *"delphicExpeditionStarted"*
- Gain Energy Credits -250, Minerals -250

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.19.md) (`STH_united_earth_story.19`)

### Flags set

`delphicExpeditionStarted`

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`) - from option 2
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.18.md) (`STH_united_earth_story.18`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.19.md) (`STH_united_earth_story.19`) - from option 3

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `xindi_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_xindiProbe1`
- **Source file:** `STH_united_earth_event_chains.txt`

## Flags set by this event

`delphicExpeditionStarted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
