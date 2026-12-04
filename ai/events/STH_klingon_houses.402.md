# STH_klingon_houses.402

- **Type:** Event
- **ID:** `STH_klingon_houses.402`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.402](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.402)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Remember this as target *"former_leader"*
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_antaak"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house antaak"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_antaak"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_mogh"* is set
    - **None of these:**
      - Leader flag *"worfLeader"* is set
      - Leader flag *"kurnLeader"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house mogh"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_mogh"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_mrek"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house mrek"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_mrek"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_mokai"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house mokai"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_mokai"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_duras"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house duras"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_duras"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_gowron"* is set
    - **Not:** Leader flag *"gowronLeader"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house gowron"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_gowron"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_martok"* is set
    - **Not:** Leader flag *"martokLeader"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house martok"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_martok"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_kor"* is set
    - **None of these:**
      - Leader flag *"korLeader"* is set
      - Leader flag *"kolLeader"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house kor"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_kor"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_kang"* is set
    - **Not:** Leader flag *"kangLeader"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house kang"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_kang"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_koloth"* is set
    - **Not:** Leader flag *"kolothLeader"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house koloth"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_koloth"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_gorkon"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house gorkon"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_gowron"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_tkuvma"* is set
    - **Not:** Leader flag *"tkuvmaLeader"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house tkuvma"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_tkuvma"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_kmpec"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house kmpec"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_kmpec"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_ktohmaag"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house ktohmaag"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_ktohmaag"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_kruge"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house kruge"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_kruge"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_vrag"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house vrag"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_vrag"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_palkar"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house palkar"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_palkar"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_mowga"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house mowga"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_mowga"* is set
        - Assign leader: Target "former leader"
  - **If the following is true:**
    - Leader flag *"leader_klingon_house_dgor"* is set
  - **Then do:**
    - Transfer ownership to: Target "klingon house dgor"
    - **The owner:**
      - **Random Subject:**
        - **Where:**
          - Country flag *"klingon_house_dgor"* is set
        - Assign leader: Target "former leader"

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ruler_removed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
