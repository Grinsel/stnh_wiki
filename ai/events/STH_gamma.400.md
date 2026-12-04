# Time to return home

- **Type:** Event
- **ID:** `STH_gamma.400`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.400](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.400)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Time to return home (text key `STH_gamma.400.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

Every great expedition must come to an end eventually and so it is time for the \[gamma_fleet_name.GetName\] to return back to the Idran System and back through the Bajoran Wormhole.

The fleet will now recall their science teams and return home.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (1)

1. Welcome home.

## Option 1 of 1: Welcome home.

Button text key: `STH_gamma.401.a`

### Effects

- Trigger event [STH_gamma.401](https://www.stnewhorizons.org/ai/events/STH_gamma.401.md) (random delay up to 40 days)

### Triggers events

- [Fleet has returned home](https://www.stnewhorizons.org/ai/events/STH_gamma.401.md) (`STH_gamma.401`)

## Triggered By (35)

Events that fire this event:

- [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`) - via option 2 "It is not worth our time."
- [Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_gamma.111.md) (`STH_gamma.111`) - via option 3 "Return to previous course."
- [Mission Successful](https://www.stnewhorizons.org/ai/events/STH_gamma.112.md) (`STH_gamma.112`) - via option 1 "Continue the mission."
- [Away team captured!](https://www.stnewhorizons.org/ai/events/STH_gamma.113.md) (`STH_gamma.113`) - via option 2 "Abandon the team."
- [Away team rescued](https://www.stnewhorizons.org/ai/events/STH_gamma.114.md) (`STH_gamma.114`) - via option 1 "Well done."
- [Mission a disaster](https://www.stnewhorizons.org/ai/events/STH_gamma.115.md) (`STH_gamma.115`) - via option 1 "This is a disaster."
- [New Culture Discovered](https://www.stnewhorizons.org/ai/events/STH_gamma.116.md) (`STH_gamma.116`) - via option 1 "A worthwhile experience."
- [A lifeless planet found](https://www.stnewhorizons.org/ai/events/STH_gamma.117.md) (`STH_gamma.117`) - via option 1 "Better luck next time."
- [MIneral rich planet found](https://www.stnewhorizons.org/ai/events/STH_gamma.118.md) (`STH_gamma.118`) - via option 1 "Gather the resources."
- [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.121.md) (`STH_gamma.121`) - via option 2 "Reverse course."
- [Unable to find a cure for the Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.124.md) (`STH_gamma.124`) - via option 1 "Resume the journey."
- [The Quickening, a cure found](https://www.stnewhorizons.org/ai/events/STH_gamma.129.md) (`STH_gamma.129`) - via option 1 "The Teplans are cured."
- [Unusual Asteroid Detected](https://www.stnewhorizons.org/ai/events/STH_gamma.130.md) (`STH_gamma.130`) - via option 7 "Ignore and continue the mission."
- [Asteroid Facility](https://www.stnewhorizons.org/ai/events/STH_gamma.131.md) (`STH_gamma.131`) - via option 1 "Excellent."
- [Asteroid Facility](https://www.stnewhorizons.org/ai/events/STH_gamma.132.md) (`STH_gamma.132`) - via option 1 "Time to move on."
- [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.133.md) (`STH_gamma.133`) - via option 1 "Take the Crystal.", option 2 "Politely refuse."
- [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.134.md) (`STH_gamma.134`) - via option 1 "Provide the colony the Boronite.", option 2 "They can take care of themselves."
- [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.135.md) (`STH_gamma.135`) - via option 1 "An unfortunate event."
- [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.136.md) (`STH_gamma.136`) - via option 1 "Time to move on."
- [A new nebula discovered](https://www.stnewhorizons.org/ai/events/STH_gamma.141.md) (`STH_gamma.141`) - via option 1 "An excellent find."
- [A new nebula discovered](https://www.stnewhorizons.org/ai/events/STH_gamma.142.md) (`STH_gamma.142`) - via option 1 "An excellent find."
- [Ambush at the Nebula](https://www.stnewhorizons.org/ai/events/STH_gamma.143.md) (`STH_gamma.143`) - via option 1 "Stand and Fight.", option 2 "Retreat."
- [Fleet Victory](https://www.stnewhorizons.org/ai/events/STH_gamma.144.md) (`STH_gamma.144`) - via option 1 "Continue the mission."
- [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.150.md) (`STH_gamma.150`) - via option 2 "Retreat."
- [Fleet Victory](https://www.stnewhorizons.org/ai/events/STH_gamma.151.md) (`STH_gamma.151`) - via option 1 "A heroic victory."
- [Karemma Traders](https://www.stnewhorizons.org/ai/events/STH_gamma.210.md) (`STH_gamma.210`) - via option 1 "Purchase Minerals.", option 2 "Purchase Alloys.", option 3 "Purchase Luxuries.", option 4 "Purchase Luxuries.", option 5 "Purchase Luxuries.", option 6 "Purchase Luxuries.", option 7 "Purchase Luxuries."
- [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.220.md) (`STH_gamma.220`) - via option 2 "This is not our business."
- [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.222.md) (`STH_gamma.222`) - via option 1 "The Nyberrite Alliance is pleased.", option 2 "The Rakharian Free States send their thanks.", option 3 "The Argrathian Commonwealth are grateful.", option 4 "The Argrathian Commonwealth are grateful."
- [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.223.md) (`STH_gamma.223`) - via option 1 "The Nyberrite Alliance are insulted.", option 2 "The Rakharian Free States are offended.", option 3 "The Argrathian Commonwealth are annoyed.", option 4 "The Skrreean Republic are insulted."
- [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.224.md) (`STH_gamma.224`) - via option 2 "Prepare to retreat."
- [Fleet Victorious](https://www.stnewhorizons.org/ai/events/STH_gamma.225.md) (`STH_gamma.225`) - via option 1 "Continue the mission."
- [Communications from the Tosk](https://www.stnewhorizons.org/ai/events/STH_gamma.230.md) (`STH_gamma.230`) - via option 2 "We will not help you."
- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_gamma.231.md) (`STH_gamma.231`) - via option 3 "Take them."
- [Freedom for the Tosk](https://www.stnewhorizons.org/ai/events/STH_gamma.235.md) (`STH_gamma.235`) - via option 1 "Allow them to settle on our capital.", option 3 "They are not welcome within our borders."
- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.314.md) (`STH_gamma.314`) - via option 1 "Continue the mission."

## Triggers (1)

Events this event fires:

- [Fleet has returned home](https://www.stnewhorizons.org/ai/events/STH_gamma.401.md) (`STH_gamma.401`) - from option 1

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
