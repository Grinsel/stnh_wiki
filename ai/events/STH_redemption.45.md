# The Chancellor is Dead...

- **Type:** Event
- **ID:** `STH_redemption.45`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.45](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.45)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** The Chancellor is Dead... (text key `STH_redemption.45.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingonLeadership1` ([image](https://www.stnewhorizons.org/pictures/klingonLeadership1.webp))
- **Source file:** `STH_redemption_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Word has reached the Federation Council from the Klingon Empire, Chancellor K'mpec has passed on to Sto-Vo-Kor. We have passed on our condolences and will mourn the passing of a leader who held he peace treaty in high regard, as we move on to more uncertain times.

**Condition** (this text is used if):

- Country flag *"united_federation_of_planets"* is set

## Description variant 2 of 2

Our warriors cry out to let the dead know a new warrior travels the barge to the Great Halls of Sto-Vo-Kor. \[Root.GetRulerName\] As one regime ends and new one begins.

**Condition** (this text is used if):

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_redemption.46](https://www.stnewhorizons.org/ai/events/STH_redemption.46.md) after 3 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_ruling_house"* is set
  - Remove country flag *"klingon_ruling_house"*

## Options (1)

1. ...Long Live the Chancellor.

## Option 1 of 1: ...Long Live the Chancellor.

Button text key: `STH_redemption.45.a`

### Effects

- **If the following is true:**
  - Country flag *"klingon_empire"* is set
- **Then do:**
  - **If the following is true:**
    - **For any owned leader where:**
      - Leader flag *"kmpecLeader"* is set
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"kmpecLeader"* is set
      - **Kill leader:**
        - Show Notification: **yes**
  - **If the following is true:**
    - Country flag *"redemption_event_gowron"* is set
  - **Then do:**
    - **For every owned leader:**
      - **Where:**
        - Leader flag *"sth_klingon_ho_duras"* is set
      - Transfer ownership to: Target "klingon house duras"
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"gowronLeader"* is set
      - Remember this as target *"gowronLeader"*
      - **Target "klingon empire":**
        - Assign leader: The previous scope
    - **Random Subject:**
      - **Where:**
        - Is House Gowron: **yes**
      - Set country flag *"klingon_ruling_house"*
      - **Set Subject Of:**
        - Who: Event Target:Klingon Empire
        - Preset: Great House
    - **Random Subject:**
      - **Where:**
        - Is House Duras: **yes**
      - Remember this as target *"house_duras_redempion"*
      - **Pick a random owned leader:**
        - **Where:**
          - Leader flag *"durasLeader"* is set
        - Remember this as target *"durasLeader"*
        - **Target "house duras redempion":**
          - Assign leader: The previous scope
      - Apply opinion modifier *"opinion_ruled_by_a_rival"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_ruled_by_a_rival"* towards Target "klingon house gowron"
      - **Set Subject Of:**
        - Who: Event Target:Klingon Empire
        - Preset: Great House Disloyal
  - **If the following is true:**
    - Country flag *"redemption_event_duras"* is set
  - **Then do:**
    - **For every owned leader:**
      - **Where:**
        - Leader flag *"sth_klingon_ho_gowron"* is set
      - Transfer ownership to: Target "klingon house gowron"
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"durasLeader"* is set
      - Remember this as target *"durasLeader"*
      - **Target "klingon empire":**
        - Assign leader: The previous scope
    - **Pick a random country:**
      - **Where:**
        - Is House Duras: **yes**
      - Set country flag *"klingon_ruling_house"*
      - **Set Subject Of:**
        - Who: Event Target:Klingon Empire
        - Preset: Great House
    - **Pick a random country:**
      - **Where:**
        - Is House Gowron: **yes**
      - Remember this as target *"house_gowron_redempion"*
      - **Pick a random owned leader:**
        - **Where:**
          - Leader flag *"gowronLeader"* is set
        - Remember this as target *"gowronLeader"*
        - **Target "house gowron redempion":**
          - Assign leader: The previous scope
      - Apply opinion modifier *"opinion_ruled_by_a_rival"* towards Target "klingon empire"
      - Apply opinion modifier *"opinion_ruled_by_a_rival"* towards Target "klingon house duras"
      - **Set Subject Of:**
        - Who: Event Target:Klingon Empire
        - Preset: Great House Disloyal
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **If the following is true:**
      - **For any owned leader where:**
        - Leader flag *"kmpecLeader"* is set
    - **Then do:**
      - **Pick a random owned leader:**
        - **Where:**
          - Leader flag *"kmpecLeader"* is set
        - **Kill leader:**
          - Show Notification: **yes**
    - **If the following is true:**
      - Country flag *"redemption_event_gowron"* is set
    - **Then do:**
      - **For every owned leader:**
        - **Where:**
          - Leader flag *"sth_klingon_ho_duras"* is set
        - Transfer ownership to: Target "klingon house duras"
      - **Pick a random owned leader:**
        - **Where:**
          - Leader flag *"gowronLeader"* is set
        - Remember this as target *"gowronLeader"*
        - **Target "klingon empire":**
          - Assign leader: The previous scope
      - Assign leader: Target "gowronLeader"
      - **Pick a random country:**
        - **Where:**
          - Is House Gowron: **yes**
        - Set country flag *"klingon_ruling_house"*
        - **Set Subject Of:**
          - Who: Event Target:Klingon Empire
          - Preset: Great House
      - **Pick a random country:**
        - **Where:**
          - Is House Duras: **yes**
        - Remember this as target *"house_duras_redempion"*
        - **Pick a random owned leader:**
          - **Where:**
            - Leader flag *"durasLeader"* is set
          - Remember this as target *"durasLeader"*
          - **Target "house duras redempion":**
            - Assign leader: The previous scope
        - Apply opinion modifier *"opinion_ruled_by_a_rival"* towards Target "klingon empire"
        - Apply opinion modifier *"opinion_ruled_by_a_rival"* towards Target "klingon house gowron"
        - **Set Subject Of:**
          - Who: Event Target:Klingon Empire
          - Preset: Great House Disloyal
    - **If the following is true:**
      - Country flag *"redemption_event_duras"* is set
    - **Then do:**
      - **For every owned leader:**
        - **Where:**
          - Leader flag *"sth_klingon_ho_gowron"* is set
        - Transfer ownership to: Target "klingon house gowron"
      - **Pick a random owned leader:**
        - **Where:**
          - Leader flag *"durasLeader"* is set
        - Remember this as target *"durasLeader"*
        - **Target "klingon empire":**
          - Assign leader: The previous scope
      - Assign leader: Target "durasLeader"
      - **Pick a random country:**
        - **Where:**
          - Is House Duras: **yes**
        - Set country flag *"klingon_ruling_house"*
        - **Set Subject Of:**
          - Who: Event Target:Klingon Empire
          - Preset: Great House
      - **Pick a random country:**
        - **Where:**
          - Is House Gowron: **yes**
        - Remember this as target *"house_gowron_redempion"*
        - **Pick a random owned leader:**
          - **Where:**
            - Leader flag *"gowronLeader"* is set
          - Remember this as target *"gowronLeader"*
          - **Target "house gowron redempion":**
            - Assign leader: The previous scope
        - Apply opinion modifier *"opinion_ruled_by_a_rival"* towards Target "klingon empire"
        - Apply opinion modifier *"opinion_ruled_by_a_rival"* towards Target "klingon house duras"
        - **Set Subject Of:**
          - Who: Event Target:Klingon Empire
          - Preset: Great House Disloyal
- Set Klingon Ruling House: **yes**

### Flags set

`klingon_ruling_house`

## Triggers (1)

Events this event fires:

- [Klingon Chancellor Dies](https://www.stnewhorizons.org/ai/events/STH_redemption.46.md) (`STH_redemption.46`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Chancellor is Dead...](https://www.stnewhorizons.org/ai/events/STH_redemption.45.md) (`STH_redemption.45`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Chancellor is Dead...](https://www.stnewhorizons.org/ai/events/STH_redemption.45.md) (`STH_redemption.45`) <- **this event**
- depth 1: [Klingon Chancellor Dies](https://www.stnewhorizons.org/ai/events/STH_redemption.46.md) (`STH_redemption.46`)

## Flags set by this event

`klingon_ruling_house`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
