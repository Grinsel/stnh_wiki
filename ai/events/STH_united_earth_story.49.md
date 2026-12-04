# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.49`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.49](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.49)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.49.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseXindiShips1` ([image](https://www.stnewhorizons.org/pictures/expanseXindiShips1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

The Enterprise arrives in the Azati system, almost immediately being fired upon by the many Xindi warships patrolling the area.

The attack is soon halted though, as a squadron of Xindi-Primate and Xindi-Arboreal ships forms a protective escort around the Enterprise.

Intense bursts of communication are detected between the various Xindi vessels, until at last a shuttle docks with the Enterprise and a Xindi-Primate security detachment offers to escort Captain \[xindi_probe_leader.GetName\] to the Xindi Council chambers to present \[xindi_probe_leader.GetHerHis\] case in person.

**Condition** (this text is used if):

- Country flag *"expanseGralikTalked"* is set
- Country flag *"expanseDegraPersuaded"* is set

## Description variant 2 of 6

The Enterprise arrives in the Azati system, almost immediately being fired upon by the many Xindi warships patrolling the area.

The attack is soon halted though, as a squadron of Xindi-Primate and Xindi-Arboreal ships forms a protective escort around the Enterprise.

Intense bursts of communication are detected between the various Xindi vessels, until at last a shuttle docks with the Enterprise and a Xindi-Primate security detachment offers to escort Captain \[xindi_probe_leader.GetName\] to the Xindi Council chambers to present \[xindi_probe_leader.GetHerHis\] case in person.

**Condition** (this text is used if):

- Country flag *"expanseGralikSurvived"* is set
- Country flag *"expanseDegraPersuaded"* is set

## Description variant 3 of 6

The Enterprise arrives in the Azati system, almost immediately being fired upon by the many Xindi warships patrolling the area.

The attack is soon halted though, as a squadron of Xindi-Arboreal ships forms a protective escort around the Enterprise.

Intense bursts of communication are detected between the various Xindi vessels, until at last a shuttle docks with the Enterprise and a Xindi-Arboreal security detachment offers to escort Captain \[xindi_probe_leader.GetName\] to the Xindi Council chambers to present \[xindi_probe_leader.GetHerHis\] case in person.

**Condition** (this text is used if):

- Country flag *"expanseGralikKilled"* is set
- Country flag *"expanseDegraPersuaded"* is set

## Description variant 4 of 6

The Enterprise arrives in the Azati system, almost immediately being fired upon by the many Xindi warships patrolling the area.

The attack is soon halted though, as a squadron of Xindi-Aquatic ships forms a protective escort around the Enterprise.

Intense bursts of communication are detected between the various Xindi vessels, until at last a shuttle docks with the Enterprise and a Xindi-Aquatic and Reptilian security detachment demands Captain \[xindi_probe_leader.GetName\] comes with them to the Xindi Council chambers to plead for \[xindi_probe_leader.GetHerHis\] life in person.

**Condition** (this text is used if):

- Country flag *"expanseGralikTalked"* is set
- Country flag *"expanseDegraAbandoned"* is set

## Description variant 5 of 6

The Enterprise arrives in the Azati system, almost immediately being fired upon by the many Xindi warships patrolling the area.

The attack is soon halted though, as a squadron of Xindi-Aquatic ships forms a protective escort around the Enterprise.

Intense bursts of communication are detected between the various Xindi vessels, until at last a shuttle docks with the Enterprise and a Xindi-Aquatic and Reptilian security detachment demands Captain \[xindi_probe_leader.GetName\] comes with them to the Xindi Council chambers to plead for \[xindi_probe_leader.GetHerHis\] life in person.

**Condition** (this text is used if):

- Country flag *"expanseGralikSurvived"* is set
- Country flag *"expanseDegraAbandoned"* is set

## Description variant 6 of 6

The Enterprise arrives in the Azati system, almost immediately being fired upon by the many Xindi warships patrolling the area.

The attack is soon halted though, as a squadron of Xindi-Aquatic ships forms a protective escort around the Enterprise.

Intense bursts of communication are detected between the various Xindi vessels, until at last a shuttle docks with the Enterprise and a Xindi-Aquatic and Reptilian security detachment demands Captain \[xindi_probe_leader.GetName\] comes with them to the Xindi Council chambers to plead for \[xindi_probe_leader.GetHerHis\] life in person.

**Condition** (this text is used if):

- Country flag *"expanseGralikKilled"* is set
- Country flag *"expanseDegraAbandoned"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_united_earth_story.49.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.51](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.51.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.51.md) (`STH_united_earth_story.51`)

## Triggered By (8)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.45.md) (`STH_united_earth_story.45`) - via option 1 "Excellent."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.47.md) (`STH_united_earth_story.47`) - via option 1 "Excellent."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) (`STH_united_earth_story.50`) - via option 1 "Understood."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.70.md) (`STH_united_earth_story.70`) - via option 1 "Ignore the wreckage."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.71.md) (`STH_united_earth_story.71`) - via option 1 "Understood."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.72.md) (`STH_united_earth_story.72`) - via option 1 "Understood."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.74.md) (`STH_united_earth_story.74`) - via option 1 "Understood."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.75.md) (`STH_united_earth_story.75`) - via option 1 "Leave the infants alone.", option 2 "Adopt the infants.", option 3 "Leave a buoy to signal the Insectoids."

## Triggers (1)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.51.md) (`STH_united_earth_story.51`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 14.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)
- depth 5: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)
- depth 6: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`)
- depth 7: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md) (`STH_united_earth_story.32`)
- depth 8: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) (`STH_united_earth_story.35`)
- depth 9: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`)
- depth 10: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.40.md) (`STH_united_earth_story.40`)
- depth 12: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.43.md) (`STH_united_earth_story.43`)
- depth 13: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.45.md) (`STH_united_earth_story.45`)
- depth 14: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) (`STH_united_earth_story.49`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
