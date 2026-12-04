# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.2013`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2013](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2013)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.2013.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_starfleetVoyager` ([image](https://www.stnewhorizons.org/pictures/starfleetVoyager.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description (8 variants)

The event text has 8 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 8

Despite a desperate plea by Captain Janeway, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has refused to place \[Root.Leader.GetHerHim\]self or \[Root.Leader.GetHerHis\] crew at risk to assist the Starfleet ship.

Realising the situation was futile, Janeway prepares the Voyager to continue with its journey home.

More positively, the analysis of the data from the micro wormhole prior to its dissipation will prove useful to scientists on \[Root.Owner.Capital.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Voyager"* is set
  - **For any relation where:**
    - Is Any Starfleet Empire: **yes**

## Description variant 2 of 8

Despite a desperate plea by Captain Janeway, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has refused to place \[Root.Leader.GetHerHim\]self or \[Root.Leader.GetHerHis\] crew at risk to assist the 'Starfleet' ship.

Realising the situation was futile, Janeway prepares the Voyager to continue with its journey home.

More positively, the analysis of the data from the micro wormhole prior to its dissipation will prove useful to scientists on \[Root.Owner.Capital.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Voyager"* is set
  - **None of the following:**
    - **For any relation where:**
      - Is Any Starfleet Empire: **yes**

## Description variant 3 of 8

Despite an aggressive plea by Captain Ransom, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has refused to place \[Root.Leader.GetHerHim\]self or \[Root.Leader.GetHerHis\] crew at risk to assist the Starfleet ship.

Realising the situation was futile, Ransom prepares the Equinox to continue with its journey home.

More positively, the analysis of the data from the micro wormhole prior to its dissipation will prove useful to scientists on \[Root.Owner.Capital.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Equinox"* is set
  - **For any relation where:**
    - Is Any Starfleet Empire: **yes**

## Description variant 4 of 8

Despite an aggressive plea by Captain Ransom, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has refused to place \[Root.Leader.GetHerHim\]self or \[Root.Leader.GetHerHis\] crew at risk to assist the 'Starfleet' ship.

Realising the situation was futile, Ransom prepares the Equinox to continue with its journey home.

More positively, the analysis of the data from the micro wormhole prior to its dissipation will prove useful to scientists on \[Root.Owner.Capital.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Equinox"* is set
  - **None of the following:**
    - **For any relation where:**
      - Is Any Starfleet Empire: **yes**

## Description variant 5 of 8

Despite a well reasoned plea by Captain Chakotay, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has refused to place \[Root.Leader.GetHerHim\]self or \[Root.Leader.GetHerHis\] crew at risk to assist the Maquis ship.

Realising the situation was futile, Chakotay prepares the Val Jean to continue with its journey home.

More positively, the analysis of the data from the micro wormhole prior to its dissipation will prove useful to scientists on \[Root.Owner.Capital.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_ValJean"* is set
  - **For any relation where:**
    - Country flag *"maquisRebels"* is set

## Description variant 6 of 8

Despite a well reasoned plea by Captain Chakotay, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has refused to place \[Root.Leader.GetHerHim\]self or \[Root.Leader.GetHerHis\] crew at risk to assist the 'Maquis' ship.

Realising the situation was futile, Chakotay prepares the Val Jean to continue with its journey home.

More positively, the analysis of the data from the micro wormhole prior to its dissipation will prove useful to scientists on \[Root.Owner.Capital.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_ValJean"* is set
  - **None of the following:**
    - **For any relation where:**
      - Country flag *"maquisRebels"* is set

## Description variant 7 of 8

Despite a somewhat arrogant demand from Gul Evek, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has refused to place \[Root.Leader.GetHerHim\]self or \[Root.Leader.GetHerHis\] crew at risk to assist the Cardassian ship.

Realising the situation was futile, Evek prepares the Vetar to continue with its journey home.

More positively, the analysis of the data from the micro wormhole prior to its dissipation will prove useful to scientists on \[Root.Owner.Capital.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Vetar"* is set
  - **For any relation where:**
    - Is Cardassia Story Empire: **yes**

## Description variant 8 of 8

Despite a somewhat arrogant demand from Gul Evek, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has refused to place \[Root.Leader.GetHerHim\]self or \[Root.Leader.GetHerHis\] crew at risk to assist the 'Cardassian' ship.

Realising the situation was futile, Evek prepares the Vetar to continue with its journey home.

More positively, the analysis of the data from the micro wormhole prior to its dissipation will prove useful to scientists on \[Root.Owner.Capital.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Vetar"* is set
  - **None of the following:**
    - **For any relation where:**
      - Is Cardassia Story Empire: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_distress_call_event.2013.a`

### Effects

- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research
- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Society Research
- ***Behind the scenes:***
  - Destroy Ambient Object: Event Target:EyeOfTheNeedleWormhole

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2010.md) (`STH_distress_call_event.2010`) - via option 2 "It's too great a risk."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2010.md) (`STH_distress_call_event.2010`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2013.md) (`STH_distress_call_event.2013`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
