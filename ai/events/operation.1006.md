# Asset Acquired

- **Type:** Event
- **ID:** `operation.1006`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.1006](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Asset Acquired (text key `operation.1006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target.capital_scope`
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Depending on:**
  - Trigger: Has Country Flag
  - **Bureaucrat:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have secured access to an official within the \[from.target.GetAdj\] civic hierarchy. This Asset will be kept secure but poised, ready to assist us with future operations - particularly when we might brush up against diplomatic or governmental issues.
  - **Clerk:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have secured access to an official within the \[from.target.GetAdj\] civic hierarchy. This Asset will be kept secure but poised, ready to assist us with future operations - particularly when we might brush up against diplomatic or governmental issues.
  - **Economist:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network is now bolstered by access to an influential \[from.target.GetAdj\] professional, ready to assist us with operations which may benefit from the Asset's own network contacts, or the weight of their reputation.
  - **Scientist:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network is now bolstered by access to an influential \[from.target.GetAdj\] professional, ready to assist us with operations which may benefit from the Asset's own network contacts, or the weight of their reputation.
  - **Junior Officer:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have lured an underappreciated member of the \[from.target.GetAdj\] citizenry, whose attitude and contacts amongst the lower rungs of society are sure to aid our Operations in various ways.
  - **Criminal Underling:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have won the loyalty of a \[from.target.GetAdj\] rebel, whose desire for disruptive change may easily be molded to suit our goals as well.
  - **Attache:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have secured access to an official within the \[from.target.GetAdj\] civic hierarchy. This Asset will be kept secure but poised, ready to assist us with future operations - particularly when we might brush up against diplomatic or governmental issues.
  - **Laborer:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have lured an underappreciated member of the \[from.target.GetAdj\] citizenry, whose attitude and contacts amongst the lower rungs of society are sure to aid our Operations in various ways.
  - **Hacker:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have won the loyalty of a \[from.target.GetAdj\] rebel, whose desire for disruptive change may easily be molded to suit our goals as well.
  - **Arms Smuggler:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have won the loyalty of a \[from.target.GetAdj\] rebel, whose desire for disruptive change may easily be molded to suit our goals as well.
  - **Agitator:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have won the loyalty of a \[from.target.GetAdj\] rebel, whose desire for disruptive change may easily be molded to suit our goals as well.
  - **Newscaster:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network now has access to an influential figure within \[from.target.GetAdj\] culture, whose desire to maintain their public profile pairs splendidly with ambitions we may wish to wield, to manipulate hearts and minds.
  - **Pop Icon:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network now has access to an influential figure within \[from.target.GetAdj\] culture, whose desire to maintain their public profile pairs splendidly with ambitions we may wish to wield, to manipulate hearts and minds.
  - **Academic:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network is now bolstered by access to an influential \[from.target.GetAdj\] professional, ready to assist us with operations which may benefit from the Asset's own network contacts, or the weight of their reputation.
  - **Veteran:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have lured an underappreciated member of the \[from.target.GetAdj\] citizenry, whose attitude and contacts amongst the lower rungs of society are sure to aid our Operations in various ways.
  - **Synapse Drone:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network has secured access to a modified \[from.target.GetAdj\] drone, the benefits of which will be obvious whenever we might wish to infiltrate or otherwise manipulate the \[from.target.GetName\] entity.
  - **Ephapse Relay:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have laid claim to part of the \[from.target.GetName\] entity - an Asset which will allow us to interfere with the hive, obscure our movements against it, and much more.
  - **Labor Drone:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network has secured access to a modified \[from.target.GetAdj\] drone, the benefits of which will be obvious whenever we might wish to infiltrate or otherwise manipulate the \[from.target.GetName\] entity.
  - **Research Drone:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network has secured access to a modified \[from.target.GetAdj\] drone, the benefits of which will be obvious whenever we might wish to infiltrate or otherwise manipulate the \[from.target.GetName\] entity.
  - **Warrior Drone:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network has secured access to a modified \[from.target.GetAdj\] drone, the benefits of which will be obvious whenever we might wish to infiltrate or otherwise manipulate the \[from.target.GetName\] entity.
  - **Behavioral Regulator:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have laid claim to part of the \[from.target.GetName\] entity - an Asset which will allow us to interfere with the hive, obscure our movements against it, and much more.
  - **Pheromone Emitter:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have laid claim to part of the \[from.target.GetName\] entity - an Asset which will allow us to interfere with the hive, obscure our movements against it, and much more.
  - **Resource Distribution Node:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network is now bolstered by access to part of the network on which the \[from.target.GetName\] operates. Should we wish to obscure our movements against the machine entity, send it false information or otherwise interfere with it: its own protocols may now be weaponized against it.
  - **Cortex Node:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have laid claim to part of the \[from.target.GetName\] entity - an Asset which will allow us to interfere with the hive, obscure our movements against it, and much more.
  - **Coordination System:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have laid claim to part of the \[from.target.GetName\] entity - an Asset which will allow us to interfere with the machine intelligence with direct and devastating consequences.
  - **Engagement Protocol:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network is now bolstered by access to part of the network on which the \[from.target.GetName\] operates. Should we wish to obscure our movements against the machine entity, send it false information or otherwise interfere with it: its own protocols may now be weaponized against it.
  - **Logistics System:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network is now bolstered by access to part of the network on which the \[from.target.GetName\] operates. Should we wish to obscure our movements against the machine entity, send it false information or otherwise interfere with it: its own protocols may now be weaponized against it.
  - **Research Database:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network is now bolstered by access to part of the network on which the \[from.target.GetName\] operates. Should we wish to obscure our movements against the machine entity, send it false information or otherwise interfere with it: its own protocols may now be weaponized against it.
  - **War Algorithm:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network is now bolstered by access to part of the network on which the \[from.target.GetName\] operates. Should we wish to obscure our movements against the machine entity, send it false information or otherwise interfere with it: its own protocols may now be weaponized against it.
  - **Command Relay:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have laid claim to part of the \[from.target.GetName\] entity - an Asset which will allow us to interfere with the machine intelligence with direct and devastating consequences.
  - **Dispatch Uplink:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have laid claim to part of the \[from.target.GetName\] entity - an Asset which will allow us to interfere with the machine intelligence with direct and devastating consequences.
  - **Resource Pylon:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have laid claim to part of the \[from.target.GetName\] entity - an Asset which will allow us to interfere with the machine intelligence with direct and devastating consequences.
  - **Memory Cache:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network is now bolstered by access to part of the network on which the \[from.target.GetName\] operates. Should we wish to obscure our movements against the machine entity, send it false information or otherwise interfere with it: its own protocols may now be weaponized against it.
  - **Weapons Platform:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. Our Spy Network is now bolstered by access to part of the network on which the \[from.target.GetName\] operates. Should we wish to obscure our movements against the machine entity, send it false information or otherwise interfere with it: its own protocols may now be weaponized against it.
  - **Fail text:**
    - Spymaster \[from.spynetwork.leader.GetName\] reports from the \[from.target.GetName\]: a successful execution so far. We have secured a valuable Asset which will bolster our intelligence-gathering and espionage activities inside \[from.target.GetAdj\] space.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [sth_q_events.7010](https://www.stnewhorizons.org/ai/events/sth_q_events.7010.md)

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The root scope:**
  - Espionage Acquire Asset Create Asset: **yes**
- **The source -> Spynetwork:**
  - -15 Add Spy Network Level

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The owner:**
    - **If the following is true:**
      - **Not:** Country flag *"operation_complete_acquire_asset"* is set
    - **Then do:**
      - Set variable *"tinker_tailor_soldier_blorg_achievement_count"* = 1
      - Set country flag *"operation_complete_acquire_asset"*
- Destroy Espionage Operation: From

## Triggers (1)

Events this event fires:

- [Tutorial: Assigning Assets](https://www.stnewhorizons.org/ai/events/sth_q_events.7010.md) (`sth_q_events.7010`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Asset Acquired](https://www.stnewhorizons.org/ai/events/operation.1006.md) (`operation.1006`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Asset Acquired](https://www.stnewhorizons.org/ai/events/operation.1006.md) (`operation.1006`) <- **this event**
- depth 1: [Tutorial: Assigning Assets](https://www.stnewhorizons.org/ai/events/sth_q_events.7010.md) (`sth_q_events.7010`)

## Flags set by this event

`operation_complete_acquire_asset`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
