# Khitomer Accords Signed

- **Type:** Event
- **ID:** `STH_federation_story.1049`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1049](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1049)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Khitomer Accords Signed (text key `STH_federation_story.1049.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federation_klingon` ([image](https://www.stnewhorizons.org/pictures/federation_klingon.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

This is a historic day for all members of the Federation and warriors of the Klingon Empire! After years of open hostility and fierce wars both countries have signed the Khitomer Accords, which will bring each empire closer together and open the way to forge a peaceful future together.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Event chain *"undiscovered_country_event_chain"* is active
- **Then do:**
  - End event chain: *"undiscovered_country_event_chain"*

## Options (1)

1. To the Undiscovered Country.

## Option 1 of 1: To the Undiscovered Country.

Button text key: `STH_federation_story.1049.a`

### Effects

- Apply opinion modifier *"opinion_khitomer_accords"* towards The source
- **Add Trust:**
  - `amount = 35`
  - Who: From
- **Remove Opinion Modifier:**
  - Who: From
  - Modifier: Our Rival
- **Remove Opinion Modifier:**
  - Who: From
  - Modifier: Insulted
- End Rivalry: From
- **The source:**
  - Apply opinion modifier *"opinion_khitomer_accords"* towards The root scope
  - **Remove Opinion Modifier:**
    - Who: Root
    - Modifier: Our Rival
  - **Remove Opinion Modifier:**
    - Who: Root
    - Modifier: Insulted
  - **Add Trust:**
    - `amount = 35`
    - Who: Root
  - End Rivalry: Root
  - **Set Truce:**
    - **Target:** root
    - Type: Alliance
- ***Behind the scenes:***
  - **For every system:**
    - **Where:**
      - Is owned by The root scope OR Is owned by The source
    - **Remove Claims:**
      - Who: From
    - **Remove Claims:**
      - Who: Root
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - **Not:** Is the same as The source
    - Trigger event [STH_federation_story.1050](https://www.stnewhorizons.org/ai/events/STH_federation_story.1050.md)

### Triggers events

- [Historic Agreement between Federation and Klingons](https://www.stnewhorizons.org/ai/events/STH_federation_story.1050.md) (`STH_federation_story.1050`)

## Triggered By (1)

Events that fire this event:

- [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`) - via option 1 "Sign the Accords."

## Triggers (1)

Events this event fires:

- [Historic Agreement between Federation and Klingons](https://www.stnewhorizons.org/ai/events/STH_federation_story.1050.md) (`STH_federation_story.1050`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_federation_story.1058`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1058.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.1058`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1058.md)
- depth 1: [General Chang defeated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1046.md) (`STH_federation_story.1046`)
- depth 1: [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`)
- depth 2: [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`)
- depth 2: [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`) <- **this event**
- depth 3: [Historic Agreement between Federation and Klingons](https://www.stnewhorizons.org/ai/events/STH_federation_story.1050.md) (`STH_federation_story.1050`)
- depth 2: [`STH_federation_story.1059`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1059.md)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `undiscovered_country_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_klingonTMPEra`
- **Source file:** `STH_federation_event_chains.txt`
- **Other events referring to it (7):** [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`), [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1004.md) (`STH_federation_story.1004`), [Assassination attempt prevented](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md) (`STH_federation_story.1025`), [Klingons Attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1026.md) (`STH_federation_story.1026`), [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`), [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`), [Federation refuse to help](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md) (`STH_federation_story.1051`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
