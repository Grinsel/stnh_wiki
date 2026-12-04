# The \[crisis_beacon_crisis_country.GetName\], Hooked

- **Type:** Event
- **ID:** `operation.4005`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.4005](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.4005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** The \[crisis_beacon_crisis_country.GetName\], Hooked (text key `operation.4005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:crisis_beacon_crisis_system`
- **Picture:** `GFX_evt_unidentified_monster` ([image](https://www.stnewhorizons.org/pictures/unidentified_monster.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Hidden:Event Target:Crisis Beacon Crisis Country:**
  - **Depending on:**
    - Trigger: Is Country Type
    - **Ai Empire:**
      - Our researchers can only speculate upon the quick and adaptive thinking employed by our operatives when they successfully lured a fleet from the ongoing Contingency threat. Whether by an elaborate protocol hacking or by fabricating some sort of loophole override, our remote scans now confirm a hostile presence in transit between the \[crisis_beacon_crisis_system.GetName\] system and the \[crisis_beacon_target_country.GetAdj\] capital, \[crisis_beacon_target_capital.GetName\]. Whether or not the \[crisis_beacon_target_country.GetName\] have other ongoing concerns during these turbulent times: our actions have ensured they shall have at least one more pressing matter to attend to.
    - **Awakened Marauders:**
      - Despite their recent attempts at unity, the \[raider_khanate.GetName\] have proven an uncomplicated prey to bait in anger. Our team worked hard to antagonize one Commander in particular, whose boiling rage is now being directed at faster-than-light speeds toward the \[crisis_beacon_target_country.GetAdj\] capital, \[crisis_beacon_target_capital.GetName\]. Our operatives are resolute that any starbase unfortunate enough to lie between the \[crisis_beacon_crisis_system.GetName\] system and the \[crisis_beacon_target_country.GetName\] will play chaotic host to this small band of marauders. Let us hope this sacrifice is not in vain.
    - **Extradimensional:**
      - Our efforts against the Extradimensional Invaders have paid off, though the cost was certainly steep. Our operatives have successfully duped an extra-dimensional fleet into thinking one of their dimensional anchors is under threat, deep inside \[crisis_beacon_target_country.GetAdj\] territory. Ships are now en route to \[crisis_beacon_target_capital.GetName\] from the \[crisis_beacon_crisis_system.GetName\] system. Spymaster \[from.spynetwork.leader.GetName\] will continue to monitor the situation, but it is unlikely we will see our operatives returned to us. We must now watch, and trust that our lure serves our plan.
    - **Extradimensional 2:**
      - Our efforts against the Extradimensional Invaders have paid off, though the cost was certainly steep. Our operatives have successfully duped an extra-dimensional fleet into thinking one of their dimensional anchors is under threat, deep inside \[crisis_beacon_target_country.GetAdj\] territory. Ships are now en route to \[crisis_beacon_target_capital.GetName\] from the \[crisis_beacon_crisis_system.GetName\] system. Spymaster \[from.spynetwork.leader.GetName\] will continue to monitor the situation, but it is unlikely we will see our operatives returned to us. We must now watch, and trust that our lure serves our plan.
    - **Extradimensional 3:**
      - Our efforts against the Extradimensional Invaders have paid off, though the cost was certainly steep. Our operatives have successfully duped an extra-dimensional fleet into thinking one of their dimensional anchors is under threat, deep inside \[crisis_beacon_target_country.GetAdj\] territory. Ships are now en route to \[crisis_beacon_target_capital.GetName\] from the \[crisis_beacon_crisis_system.GetName\] system. Spymaster \[from.spynetwork.leader.GetName\] will continue to monitor the situation, but it is unlikely we will see our operatives returned to us. We must now watch, and trust that our lure serves our plan.
    - **Gray Goo:**
      - Drawing the focused attention of entities as piecemeal as this so-called Gray Tempest was no mean feat. Our operatives succeeded by way of a one-shot, modulating carrier wave pointed squarely in the direction of the \[crisis_beacon_target_country.GetName\]. Constructing this wave was a fraught effort, as the distance between the \[crisis_beacon_crisis_system.GetName\] system and the \[crisis_beacon_target_country.GetAdj\] capital, \[crisis_beacon_target_capital.GetName\] requires an unprecedented amount of energy. Our team resorted to triggering an uncontrollable chain reaction in the power banks of a long-range transmitter. The device held together just long enough to beam our lure across hyperspace. Long-distance telemetry suggests that a Nanite Swarm is now making its way towards the \[crisis_beacon_target_country.GetName\]. Our researchers also note readings of a catastrophic explosion in the vicinity of \[crisis_beacon_crisis_system.GetName\] - believed to be the site of our operatives' fatal endeavor.
    - **Swarm:**
      - Our research into the biological drives of the Prethoryn Scourge was conducted swiftly, but has proven effective. We devised a synthetic compound - expensive to produce, and dangerous to transport - which has succeeded in luring a fleet away from the Swarm. So adhesive is this compound that the fate of our operatives is now as bleak as that of any starbase which lies between the \[crisis_beacon_crisis_system.GetName\] system and the \[crisis_beacon_target_country.GetAdj\] capital, \[crisis_beacon_target_capital.GetName\]. The moment our operatives released the beguiling chemical, their fate was sealed. Rather than flee and risk confusing the swarm's route, our team will instead spend what remaining time they have ensuring that the trail remains intact. The \[crisis_beacon_target_country.GetName\] will soon experience the results of our sacrifice.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "crisis beacon crisis country":**
  - **Depending on:**
    - Trigger: Is Country Type
    - **Ai Empire:**
      - **The root scope:**
        - **Espionage Crisis Beacon Lure:**
          - Type: Ai Empire
    - **Awakened Marauders:**
      - **The root scope:**
        - **Espionage Crisis Beacon Lure:**
          - Type: Awakened Marauders
    - **Extradimensional:**
      - **The root scope:**
        - **Espionage Crisis Beacon Lure:**
          - Type: Extradimensional
    - **Extradimensional 2:**
      - **The root scope:**
        - **Espionage Crisis Beacon Lure:**
          - Type: Extradimensional 2
    - **Extradimensional 3:**
      - **The root scope:**
        - **Espionage Crisis Beacon Lure:**
          - Type: Extradimensional 3
    - **Gray:**
      - **The root scope:**
        - **Espionage Crisis Beacon Lure:**
          - Type: Gray
    - **Swarm:**
      - **The root scope:**
        - **Espionage Crisis Beacon Lure:**
          - Type: Swarm
- **Target "crisis beacon target country":**
  - Trigger event [operation.4010](https://www.stnewhorizons.org/ai/events/operation.4010.md)

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The source -> Spynetwork:**
  - -80 Add Spy Network Level

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **If the following is true:**
    - **The owner:**
      - **Not:** Country flag *"operation_complete_crisis_beacon"* is set
  - **Then do:**
    - **The owner:**
      - Set variable *"tinker_tailor_soldier_blorg_achievement_count"* = 1
      - Set country flag *"operation_complete_crisis_beacon"*
  - Trigger event [operation.4006](https://www.stnewhorizons.org/ai/events/operation.4006.md) after 1440 days
- Destroy Espionage Operation: From

## Triggers (2)

Events this event fires:

- [`operation.4006`](https://www.stnewhorizons.org/ai/events/operation.4006.md) - from the event's own effects (not a specific option)
- [\[crisis_beacon_crisis_fleet.GetName\] on Course for \[root.capital_scope.GetName\]](https://www.stnewhorizons.org/ai/events/operation.4010.md) (`operation.4010`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The \[crisis_beacon_crisis_country.GetName\], Hooked](https://www.stnewhorizons.org/ai/events/operation.4005.md) (`operation.4005`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The \[crisis_beacon_crisis_country.GetName\], Hooked](https://www.stnewhorizons.org/ai/events/operation.4005.md) (`operation.4005`) <- **this event**
- depth 1: [`operation.4006`](https://www.stnewhorizons.org/ai/events/operation.4006.md)
- depth 1: [\[crisis_beacon_crisis_fleet.GetName\] on Course for \[root.capital_scope.GetName\]](https://www.stnewhorizons.org/ai/events/operation.4010.md) (`operation.4010`)

## Flags set by this event

`operation_complete_crisis_beacon`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
