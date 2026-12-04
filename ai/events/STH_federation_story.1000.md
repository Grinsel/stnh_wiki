# STH_federation_story.1000

- **Type:** Event
- **ID:** `STH_federation_story.1000`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1000](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_federation_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- Are Story Events Allowed: **yes**
- Years passed: at least 140
- Country flag *"klingon_empire"* is set
- **Not:** Is at war with Target "united federation of planets"
- Country flag *"qonosSystemPraxisDestroyed"* is set
- **For any owned planet where:**
  - Has Carrier Flag: Rura Penthe
- **For any owned planet where:**
  - Has Carrier Flag: Khitomer Planet
- Target "united federation of planets" exists
- **Opinion Level:**
  - Who: Event Target:United Federation Of Planets
  - Level: at most neutral

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_federation_story.1001](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) after 60 days (random delay up to 10 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md) <- **this event**
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1004.md) (`STH_federation_story.1004`)
- depth 4: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1005.md) (`STH_federation_story.1005`)
- depth 4: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`)
- depth 5: [Guess who's coming to dinner?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1011.md) (`STH_federation_story.1011`)
- depth 6: [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`)
- depth 7: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md) (`STH_federation_story.1013`)
- depth 8: [`STH_federation_story.1014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md)
- depth 9: [Klingon Ship attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1015.md) (`STH_federation_story.1015`)
- depth 9: [Assassination attempt prevented](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md) (`STH_federation_story.1025`)
- depth 9: [Asassination attempted foiled](https://www.stnewhorizons.org/ai/events/STH_federation_story.1027.md) (`STH_federation_story.1027`)
- depth 10: [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_federation_story.1016.md) (`STH_federation_story.1016`)
- depth 10: [Demand Tribute](https://www.stnewhorizons.org/ai/events/STH_federation_story.1022.md) (`STH_federation_story.1022`)
- depth 10: [Klingons Attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1026.md) (`STH_federation_story.1026`)
- depth 10: [Time to depart](https://www.stnewhorizons.org/ai/events/STH_federation_story.1028.md) (`STH_federation_story.1028`)
- depth 10: [`STH_federation_story.1029`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1029.md)
- depth 11: [Federation Doctor arrives](https://www.stnewhorizons.org/ai/events/STH_federation_story.1017.md) (`STH_federation_story.1017`)
- depth 11: [Federation refuse to help](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md) (`STH_federation_story.1051`)
- depth 11: [Tribute Demanded](https://www.stnewhorizons.org/ai/events/STH_federation_story.1023.md) (`STH_federation_story.1023`)
- depth 11: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) (`STH_federation_story.1053`)
- depth 12: [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1024.md) (`STH_federation_story.1024`)
- depth 12: [Klingons depart, furious](https://www.stnewhorizons.org/ai/events/STH_federation_story.1052.md) (`STH_federation_story.1052`)
- depth 12: [Demand Compensation](https://www.stnewhorizons.org/ai/events/STH_federation_story.1020.md) (`STH_federation_story.1020`)
- depth 12: [The Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1035.md) (`STH_federation_story.1035`)
- depth 13: [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1018.md) (`STH_federation_story.1018`)
- depth 13: [Klingon Empire & UFP go to War](https://www.stnewhorizons.org/ai/events/STH_federation_story.1021.md) (`STH_federation_story.1021`)
- depth 13: [The Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1036.md) (`STH_federation_story.1036`)
- depth 13: [Wrong us... shall we not revenge?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1037.md) (`STH_federation_story.1037`)
- depth 14: [Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1019.md) (`STH_federation_story.1019`)
- depth 14: [Constant as the northern star...](https://www.stnewhorizons.org/ai/events/STH_federation_story.1038.md) (`STH_federation_story.1038`)
- depth 14: [Stop the Assassins](https://www.stnewhorizons.org/ai/events/STH_federation_story.1056.md) (`STH_federation_story.1056`)
- depth 15: [Plot against the Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1030.md) (`STH_federation_story.1030`)
- depth 15: [Assassin Captured!](https://www.stnewhorizons.org/ai/events/STH_federation_story.1055.md) (`STH_federation_story.1055`)
- depth 15: [Both Leaders Killed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1039.md) (`STH_federation_story.1039`)
- depth 15: [President Assassinated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1041.md) (`STH_federation_story.1041`)
- depth 15: [Assassin Revealed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1043.md) (`STH_federation_story.1043`)
- depth 15: [Leaders Saved](https://www.stnewhorizons.org/ai/events/STH_federation_story.1044.md) (`STH_federation_story.1044`)
- depth 16: [Cry havoc, and let slip the Dogs of War](https://www.stnewhorizons.org/ai/events/STH_federation_story.1045.md) (`STH_federation_story.1045`)
- depth 16: [Leaders Assassinated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1040.md) (`STH_federation_story.1040`)
- depth 16: [Federation President Killed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1042.md) (`STH_federation_story.1042`)
- depth 16: [Assassin Captured!](https://www.stnewhorizons.org/ai/events/STH_federation_story.1054.md) (`STH_federation_story.1054`)
- depth 17: [We've been Betrayed!](https://www.stnewhorizons.org/ai/events/STH_federation_story.1060.md) (`STH_federation_story.1060`)
- depth 12: [Escape from Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1031.md) (`STH_federation_story.1031`)
- depth 12: [Rescue attempt fails](https://www.stnewhorizons.org/ai/events/STH_federation_story.1033.md) (`STH_federation_story.1033`)
- depth 13: [Prisoners escape Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1032.md) (`STH_federation_story.1032`)
- depth 13: [Mysterious singal over Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1034.md) (`STH_federation_story.1034`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
