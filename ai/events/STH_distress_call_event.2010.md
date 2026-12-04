# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.2010`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2010](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2010)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.2010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_starfleetVoyager` ([image](https://www.stnewhorizons.org/pictures/starfleetVoyager.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description (8 variants)

The event text has 8 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 8

Two-way communications have been established with the vessel on the other side of the wormhole. The vessel has identified itself as the USS Voyager, a Starfleet vessel transported against its will into the Delta Quadrant several weeks prior and captained by a Human female named Janeway.

Intelligence records seem unable to confirm the existence of the vessel's loss, but so far the evidence does seem compelling that the ship is indeed in the Delta Quadrant.

After several hours of dialogue, Janeway proposes the two crews attempt to initiate a transport through the wormhole.

Refusing to beam potential spies aboard the \[Root.GetFleetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] ponders beaming to Voyager \[Root.Leader.GetHerHim\]self in order to better assess the situation.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Voyager"* is set
  - **For any relation where:**
    - Is Any Starfleet Empire: **yes**

## Description variant 2 of 8

Two-way communications have been established with the vessel on the other side of the wormhole. The vessel has identified itself as the USS Voyager, a 'Starfleet' vessel transported against its will into the Delta Quadrant several weeks prior and captained by a alien female named Janeway.

Intelligence records seem unable to confirm the existence of the vessel's loss, but so far the evidence does seem compelling that the ship is indeed in the Delta Quadrant.

After several hours of dialogue, Janeway proposes the two crews attempt to initiate a transport through the wormhole.

Refusing to beam potential spies aboard the \[Root.GetFleetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] ponders beaming to Voyager \[Root.Leader.GetHerHim\]self in order to better assess the situation.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Voyager"* is set
  - **None of the following:**
    - **For any relation where:**
      - Is Any Starfleet Empire: **yes**

## Description variant 3 of 8

Two-way communications have been established with the vessel on the other side of the wormhole. The vessel has identified itself as the USS Equinox, a Starfleet vessel transported against its will into the Delta Quadrant several weeks prior and captained by a Human male named Ransom.

Intelligence records seem unable to confirm the existence of the vessel's loss, but so far the evidence does seem compelling that the ship is indeed in the Delta Quadrant.

After several hours of dialogue, Ransom proposes the two crews attempt to initiate a transport through the wormhole.

Refusing to beam potential spies aboard the \[Root.GetFleetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] ponders beaming to the Equinox \[Root.Leader.GetHerHim\]self in order to better assess the situation.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Equinox"* is set
  - **For any relation where:**
    - Is Any Starfleet Empire: **yes**

## Description variant 4 of 8

Two-way communications have been established with the vessel on the other side of the wormhole. The vessel has identified itself as the USS Equinox, a 'Starfleet' vessel transported against its will into the Delta Quadrant several weeks prior and captained by an alien male named Ransom.

Intelligence records seem unable to confirm the existence of the vessel's loss, but so far the evidence does seem compelling that the ship is indeed in the Delta Quadrant.

After several hours of dialogue, Ransom proposes the two crews attempt to initiate a transport through the wormhole.

Refusing to beam potential spies aboard the \[Root.GetFleetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] ponders beaming to the Equinox \[Root.Leader.GetHerHim\]self in order to better assess the situation.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Equinox"* is set
  - **None of the following:**
    - **For any relation where:**
      - Is Any Starfleet Empire: **yes**

## Description variant 5 of 8

Two-way communications have been established with the vessel on the other side of the wormhole. The vessel has identified itself as the Val Jean, a Maquis vessel transported against its will into the Delta Quadrant several weeks prior and captained by a Human male named Chakotay.

Intelligence records seem unable to confirm the existence of the vessel's loss, but so far the evidence does seem compelling that the ship is indeed in the Delta Quadrant.

After several hours of dialogue, Chakotay proposes the two crews attempt to initiate a transport through the wormhole.

Refusing to beam potential spies aboard the \[Root.GetFleetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] ponders beaming to the Val Jean \[Root.Leader.GetHerHim\]self in order to better assess the situation.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_ValJean"* is set
  - **For any relation where:**
    - Country flag *"maquisRebels"* is set

## Description variant 6 of 8

Two-way communications have been established with the vessel on the other side of the wormhole. The vessel has identified itself as the Val Jean, a 'Maquis' vessel transported against its will into the Delta Quadrant several weeks prior and captained by an alien male named Chakotay.

Intelligence records seem unable to confirm the existence of the vessel's loss, but so far the evidence does seem compelling that the ship is indeed in the Delta Quadrant.

After several hours of dialogue, Chakotay proposes the two crews attempt to initiate a transport through the wormhole.

Refusing to beam potential spies aboard the \[Root.GetFleetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] ponders beaming to the Val Jean \[Root.Leader.GetHerHim\]self in order to better assess the situation.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_ValJean"* is set
  - **None of the following:**
    - **For any relation where:**
      - Country flag *"maquisRebels"* is set

## Description variant 7 of 8

Two-way communications have been established with the vessel on the other side of the wormhole. The vessel has identified itself as the Vetar, a Cardassian vessel transported against its will into the Delta Quadrant several weeks prior and captained by a Cardassian male named Evek.

Intelligence records seem unable to confirm the existence of the vessel's loss, but so far the evidence does seem compelling that the ship is indeed in the Delta Quadrant.

After several hours of dialogue, Evek proposes the two crews attempt to initiate a transport through the wormhole.

Refusing to beam potential spies aboard the \[Root.GetFleetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] ponders beaming to the Vetar \[Root.Leader.GetHerHim\]self in order to better assess the situation.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Vetar"* is set
  - **For any relation where:**
    - Is Cardassia Story Empire: **yes**

## Description variant 8 of 8

Two-way communications have been established with the vessel on the other side of the wormhole. The vessel has identified itself as the Vetar, a 'Cardassian' vessel transported against its will into the Delta Quadrant several weeks prior and captained by an alien male named Evek.

Intelligence records seem unable to confirm the existence of the vessel's loss, but so far the evidence does seem compelling that the ship is indeed in the Delta Quadrant.

After several hours of dialogue, Evek proposes the two crews attempt to initiate a transport through the wormhole.

Refusing to beam potential spies aboard the \[Root.GetFleetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] ponders beaming to the Vetar \[Root.Leader.GetHerHim\]self in order to better assess the situation.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Vetar"* is set
  - **None of the following:**
    - **For any relation where:**
      - Is Cardassia Story Empire: **yes**

## Options (2)

1. Attempt the transport.
2. It's too great a risk.

## Option 1 of 2: Attempt the transport.

Button text key: `STH_distress_call_event.2010.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - **Modifier:**
        - `add = 25`
        - The leader exists
        - **The leader:**
          - Has Base Skill: at least 2
      - **Modifier:**
        - `add = 25`
        - The leader exists
        - **The leader:**
          - Has Base Skill: at least 3
      - **Modifier:**
        - `add = 25`
        - The leader exists
        - **The leader:**
          - Has Base Skill: at least 4
      - **Modifier:**
        - `add = 25`
        - The leader exists
        - **The leader:**
          - Has Base Skill: at least 5
      - Trigger event [STH_distress_call_event.2011](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2011.md) after 7 days
    - **25:**
      - Trigger event [STH_distress_call_event.2012](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2012.md) after 7 days

### Triggers events

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2011.md) (`STH_distress_call_event.2011`)
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2012.md) (`STH_distress_call_event.2012`)

## Option 2 of 2: It's too great a risk.

Button text key: `STH_distress_call_event.2010.b`

### Effects

- Trigger event [STH_distress_call_event.2013](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2013.md) after 3 days

### Triggers events

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2013.md) (`STH_distress_call_event.2013`)

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`) - via option 1 "Attempt to make contact."

## Triggers (3)

Events this event fires:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2011.md) (`STH_distress_call_event.2011`) - from option 1
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2012.md) (`STH_distress_call_event.2012`) - from option 1
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2013.md) (`STH_distress_call_event.2013`) - from option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2010.md) (`STH_distress_call_event.2010`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
