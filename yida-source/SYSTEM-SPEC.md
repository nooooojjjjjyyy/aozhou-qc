# Aquilla PRS QC 系统功能规格

> 数据源：宜搭应用 `APP_P1H1V27YBP2IY762JYHQ` 导出  
> 导出时间：2026-05-08T12:25:40.877Z  
> 仅包含「项目用」+ 「公开访问页面」分组共 13 张表单

---
# 一、核心业务表（项目用分组）

## 1. ITP - Job Planning Structrual

- **类型**: `process`
- **UUID**: `FORM-4212629B53284E5CB6629BFD442C4612AH1W`
- **字段数**: 49

| # | 字段名 | 类型 | 必填 | 容器 | 选项/关联 |
|---|---|---|---|---|---|
| 1 | 监理 Inspector | `SelectField` |  | - |  |
| 2 | QA/QC 序号 | `SerialNumberField` |  | - |  |
| 3 | 工件 Component | `MultiSelectField` |  | - | 选项: 顶梁 Canopy / 底座 Base  / 掩护梁 Caving Shield / 连接杆 Linkage /  顶梁侧护板  Canopy Side Shield / 掩护梁侧护板 Caving shield side shield / 支架护帮 Flippers / 推移杆 Relay Bar |
| 4 | ITP - Subgroup Canopy 顶梁分类 | `MultiSelectField` |  | - | 选项: 原材料 板材 - Raw Material Plate  / 原材料 下料 - Raw Material Cutting / 原材料 锻件 - Raw Material Forging / 原材料 热处理 - Raw Material Heat Treatment  / 原材料铸件 - Casting / 焊接前组装 - Preweld Assembly / 焊接程序 1 - Welding 1 / 焊接项目 2 - Welding 2 / 焊接程序3 - Welding 3 / 焊接程序 4 - Welding 4 / 焊接程序 5 - Welding 5 / 焊趾打磨 -Weld Toe Grinding / 无损检测 NDT  / 应力消除 - Stress Relieving / 喷砂 Blasting / 涂漆 Painting / 组装 - Assembling / FAT  |
| 5 | ITP - Subgroup Base 底座分类 | `MultiSelectField` |  | - | 选项: 原材料 板材 - Raw Material Plate  / 原材料 下料 - Raw Material Cutting / 原材料 锻件 - Raw Material Forging / 原材料 热处理 - Raw Material Heat Treatment  / 焊接前组装 - Preweld Assembly / 焊接程序 1 - Welding 1 / 焊接项目 2 - Welding 2 / 焊接程序3 - Welding 3 / 焊接程序 4 - Welding 4 / 焊接程序 5 - Welding 5 / 焊趾打磨 -Weld Toe Grinding / 无损检测 NDT  / 应力消除 - Stress Relieving / 喷砂 Blasting / 涂漆 Painting / 组装 - Assembling / FAT  |
| 6 | ITP - Caving Shield 掩护梁 | `MultiSelectField` |  | - | 选项: 原材料 板材 - Raw Material Plate  / 原材料 下料 - Raw Material Cutting / 原材料 锻件 - Raw Material Forging / 原材料 热处理 - Raw Material Heat Treatment  / 焊接前组装 - Preweld Assembly / 焊接程序 1 - Welding 1 / 焊接项目 2 - Welding 2 / 焊接程序3 - Welding 3 / 无损检测 NDT  / 阀架安装 Bracket mounting / 应力消除 - Stress Relieving / 喷砂 Blasting / 涂漆 Painting / 组装 - Assembling / FAT  / 新选项 |
| 7 | ITP - Linkage 连接杆 | `MultiSelectField` |  | - | 选项: 原材料 板材 - Raw Material Plate  / 原材料 下料 - Raw Material Cutting / 原材料 锻件 - Raw Material Forging / 原材料 热处理 - Raw Material Heat Treatment  / 焊接前组装 - Preweld Assembly / 焊接程序 1 - Welding 1 / 焊接项目 2 - Welding 2 / 焊接程序3 - Welding 3 / 焊接程序 4 - Welding 4 / 焊接程序 5 - Welding 5 / 焊趾打磨 -Weld Toe Grinding / 无损检测 NDT  / 应力消除 - Stress Relieving / 喷砂 Blasting / 涂漆 Painting / 组装 - Assembling / FAT  |
| 8 | ITP - Canopy Side Shield 顶梁侧护板 | `MultiSelectField` |  | - | 选项: 原材料 板材 - Raw Material Plate  / 原材料 下料 - Raw Material Cutting / 焊接前组装 - Preweld Assembly / 焊接程序 1 - Welding 1 / 无损检测 NDT  / 阀架安装位置 Bracket Mounting Location / 应力消除 - Stress Relieving / 喷砂 Blasting / 涂漆 Painting |
| 9 | ITP - Caving Side Shield 掩护梁侧护板 | `MultiSelectField` |  | - | 选项: 原材料 板材 - Raw Material Plate  / 原材料 下料 - Raw Material Cutting / 焊接前组装 - Preweld Assembly / 焊接程序 1 - Welding 1 / 无损检测 NDT  / 阀架安装 Bracekt Mounting  / 应力消除 - Stress Relieving / 喷砂 Blasting / 涂漆 Painting |
| 10 | ITP - PRS Flipper 支架护帮 | `MultiSelectField` |  | - | 选项: 原材料 板材 - Raw Material Plate  / 原材料 下料 - Raw Material Cutting / 材料 锻件/铸件 Forging Casting / 材料处理 铸件 Material Processing  Casting / 焊接前组装 - Preweld Assembly / 焊接程序 1 - Welding 1 / 焊接程序 2- Welding 2 / 无损检测 NDT  / 阀架安装 Bracekt Mounting  / 应力消除 - Stress Relieving / 喷砂 Blasting / 涂漆 Painting / 新选项 |
| 11 | ITP - Relay Bar 推移杆 | `MultiSelectField` |  | - | 选项: 原材料 板材 - Raw Material Plate  / 原材料 锻件 铸件- Raw Material Forging casting / 原材料 下料 - Raw Material Cutting / 原材料加工  铸件 - Raw Material Process Casting / 焊接前组装 - Preweld Assembly / 焊接程序 1 - Welding 1 / 焊接项目 2 - Welding 2 / 焊接项目 3 - Welding 3 / 无损检测 NDT  / 应力消除 - Stress Relieving / 喷砂 Blasting / 涂漆 Painting / 组装 - Assembling / FAT  |
| 12 | 图片上传 | `ImageField` |  | - |  |
| 13 | ITP - Subgroup Leg Cylinder 液压支架立柱 | `MultiSelectField` |  | - | 选项: B - 原材料 Barrel  / BB - 原材料 Barrel Base / MAS - 原材料 中缸 Major Stage / MIS - 原材料 Minor Stage / O - 其他 Other / MP1 - 材料加工 大缸底 Barrel Base / MP2 - 材料加工 进液管 Stack Pipe/POCV Mount / MP3 - 材料加工 中钢 Material Process  Major Stage  / MP4 - 材料加工 活柱 Material Prcoess Minor Stage  / MP5 - 材料加工 缸盖 Material Prcoess Gland Nut / WB - 焊接 Welding  Barrel / WM - 焊接 中缸 Welding Major Stage / NDTB - 无损大缸 NDT Barrell / NDTM -无损中缸 - NDT Major Stage / FM - 最终加工 大缸 Final machining Stage / AS1 - 底阀安装 Blipper valve assembly / AS2 - 组装 Assembly  / FT - 公能测试 Function test  / BL - 喷砂 Blasting / P - 喷漆 Painting |
| 14 | ITP - Subgroup Compensation Cylinder 平衡油缸 | `MultiSelectField` |  | - | 选项: B - 原材料 外缸 Barrel  / NDTB - 无损大缸 NDT Barrell / BB - 原材料 外缸底座 Barrel Base / BC - 原材料 外缸接头 Barrel Clevis / O - 其他 Other / MP1 - 材料加工 外缸接头 Barrel Clevis / MP-B 外缸底座 Barrel Base  / MP2 - 进液管 Stack pipe/POCV Mount / W - B 外缸焊接 Welding Barrel / NDT - 无损检验 - NDT inspection / MP3 - 材料加工 最终机加 - Final machining - Barrell / MP4 - 材料加工 活塞  Material Process Piston / MP5 - 材料加工 缸盖 Material Prcoess Gland Nut / AS - 组装 Assembly / FT - 公能测试 Function test  / BL - 喷砂 Blasting / P - 喷漆 Painting |
| 15 | ITP - Base Lift Cylinder 抬底油缸 | `MultiSelectField` |  | - | 选项: B - 原材料 外缸 Barrel  / BB - 原材料 外缸底 Barrel Base / BC - 原材料 活塞杆 - PistonRod / O - 其他 Other / MP1 - 材料加工 外缸接头 Barrel Clevis / MP2 - 进液管 Stack pipe/POCV Mount / W - B 外缸焊接 Welding Barrel / NDT - 无损检验 - NDT inspection / MP3 - 材料加工 最终机加 - Final machining - Barrell / MP4 - 材料加工 活塞  Material Process Piston / MP5 - 材料加工 缸盖 Material Prcoess Gland Nut / AS - 组装 Assembly / FT - 公能测试 Function test  / BL - 喷砂 Blasting / P - 喷漆 Painting |
| 16 | ITP - Advance Cylinder 推进油缸 | `MultiSelectField` |  | - | 选项: B - 原材料 外缸 Barrel  / BB - 原材料 外缸底 Barrel Base / BC - 原材料 活塞杆 - PistonRod / O - 其他 Other / MP1 - 材料加工 外缸接头 Barrel Clevis / MP2 - 进液管 Stack pipe/POCV Mount / W - B 外缸焊接 Welding Barrel / NDT - 无损检验 - NDT inspection / MP3 - 材料加工 最终机加 - Final machining - Barrell / MP4 - 材料加工 活塞  Material Process Piston / MP5 - 材料加工 缸盖 Material Prcoess Gland Nut / AS - 组装 Assembly / FT - 公能测试 Function test  / BL - 喷砂 Blasting / P - 喷漆 Painting |
| 17 | PL - 原材料 板材 - Raw Material Plate | `MultiSelectField` |  | - | 选项: PL-1  材料证书 Raw material certificate  / PL-2 材料复检 Raw material testing / PL-3 第三方复检 Third Party Testing / PL-4  原材料设备跟踪表 - Traceability form of raw material and equipment # / PL-5 无损检测 - 10% UT  / PL-6 不锈钢阀架 S/S Bracket steel grade verification  |
| 18 | F - 原材料锻件 -Raw Material Forging | `MultiSelectField` |  | - | 选项: F -1 锻件质量清单 - Quality certificate check  / F -2 锻件尺寸外观  - Dimensional and VT Check  / F - 3 锻件无损检测 - UT inspection / F-4 锻件跟踪性 - Traceability Check  / 新选项 |
| 19 | B - 原材料大缸 -Raw Material Barrel | `MultiSelectField` |  | - | 选项: B -1 来料和技术协议检查 - Incoming Material verification agaisnt technical agreement  / B -2 VT 大缸目视 for visible deformation and bending or cracking / B -3 每等级厚度取样内检 追溯编号 Test sample taken for internal recheck, traceability check, mechancial and chemistry test  / B-4 NL随机抽样第三方检测 NL random material sample for 3rd party material check / B-5 内部生产阀架 - 板材符合工艺卡  All brackets made by CBMJ shall have raw material plate checked  / B-6 分包阀架 - 符合图纸要求 Check all subcontracted brackets, verification against drawing required  |
| 20 | BB - 原材料大缸底- Barrel Base  | `MultiSelectField` |  | - | 选项: BB -1 来料铸锻件技术检测  Check incoming casting or forging parts against technical agreement / BB  -2 VT BV 加目视 尺寸 Visual and dimension / BB-3 NDT BV加 无损检测   |
| 21 | PS - 原材料活塞- Piston | `MultiSelectField` |  | - | 选项: PS -1 材料证书 Certificate number / PS -2 每批每供应商取样内检 Internal retest every batch/supplier  / PS-3 第三方随机检测 3rd party material testing  |
| 22 | BC - 原材料外缸链接- Barrel Clevis | `MultiSelectField` |  | - | 选项: PS -1 材料证书 Certificate number / PS -2 每批每供应商取样内检 Internal retest every batch/supplier  / PS-3 第三方随机检测 3rd party material testing  |
| 23 | MAS - 原材料中缸-Raw Material Barrel | `MultiSelectField` |  | - | 选项: MAS -1 来料和技术协议检查 - Incoming Material verification agaisnt technical agreement  / MAS  -2 VT 中缸目视  major stage VT for bending, defomraiton or cracking  / MAS -3 每等级厚度取样内检 追溯编号 Test sample taken for internal recheck, traceability check, mechancial and chemistry test  / MAS-4 NL随机抽样第三方检测 NL random material sample for 3rd party material check |
| 24 | MIS - 原材料活柱-Raw Material Major Stage | `MultiSelectField` |  | - | 选项: MIS -1 材料证书 - Material Certificate / MIS -2 BV加VT 中缸目视  Minor stage VT for bending, defomraiton or cracking  / MIS -3 取样内检 追溯编号 Test sample taken for internal recheck, traceability check, mechancial and chemistry test  / MIS-4 NL随机抽样第三方检测 NL random material sample for 3rd party material check |
| 25 | O - 其他材料 Other | `MultiSelectField` |  | - | 选项: O-1 缸盖材料取样分析 Gland nut material for chem  / O-2 密封件 Seal kit verfication  / O-3 进液钢管才 Stack pie steel against spec  |
| 26 | RM- 原材料 - 板材 Raw Material Plates | `MultiSelectField` |  | - | 选项: 材料证书 Record raw material certiificate  / 提取式样性能分析 Sampling for material testing / 力匹取样进行第三方检测 NL to random select sample for 3rd party testing  / 北煤提供材料清单 CBMJ to provide BOM / 材料超声探伤 UT on steel plate in raw form pre-cut / 不锈钢阀架-验证钢材等级。Stainless Steel Bracket Grade Verification  |
| 27 | RM- 原材料 - 板材 Raw Material Plates | `MultiSelectField` |  | - | 选项: 材料证书 Record raw material certiificate  / 提取式样性能分析 Sampling for material testing / 力匹取样进行第三方检测 NL to random select sample for 3rd party testing  / 北煤提供材料清单 CBMJ to provide BOM / 材料超声探伤 UT on steel plate in raw form pre-cut / 不锈钢阀架-验证钢材等级。Stainless Steel Bracket Grade Verification  |
| 28 | MP - 原材料处理板材 - Material Prcoess - Plates | `MultiSelectField` |  | - | 选项: MPP-1 切割尺寸符合工艺卡 Dimension verification against process card / MPP2 - 验证坡口边缘角度 Verify Bevel edging and angles  / MPP3 - VT 边缘质量 无夹杂 Edge finish check, free of inclusions  / MPP4 - Dimension verification 平面度和其他尺寸 / MPP5 -  指定板材弯折位置和半径 Inspect bend radius location and size  / MPP6 - 验证北煤探伤 Wtiness internal MT inspection |
| 29 | MP - 原材料处理 锻件 -  Material Prcoess - Forging | `MultiSelectField` |  | - | 选项: MPC1 - 杆头链接热处理  - Heat treatment of AFC Clevis / MPC2 - UT 探伤 UT inspection post HT / MPC3 - 硬度检测 Hardness Testing / MPC4 - VT 外观 尺寸 VT and dimension |
| 30 | MP - 原材料处理 铸件 -  Material Prcoess - Casting | `MultiSelectField` |  | - | 选项: 柱窝热处理 Heat treatment of Leg Pocket / 中间槽接头热处理 Heat treatment of AFC Clevis / 超声无损检测 UT Inspection / 表面硬度检测 Surface Hardness Testing / 加工后检测尺寸 Dimension check after machining |
| 31 | MP - 材料处理 大缸 - Material Process - Barrell | `MultiSelectField` |  | - | 选项: MP-1 下料尺寸符合工艺卡 Cut length dimensions  / MP-2 UT   / MP-3 热处理 Heat treatment prcoess control  / MP-4 表面硬度 Surface hardness  / MP-5 热处理机械性能, 冲击，硬度，化学. Mechanical testing - impact, hardness and chemistry  / MP-6 粗加工尺寸 Rough machining dimension / MP-7 验证精镗尺寸 Fine boring dimension / MP-8 密封区域和螺纹尺寸  Seal Dimension and glan nut thread dimension / MP-9 VT 镀铜表面光洁度 Copper coating finish  / MP-10 镀铜厚度 coating thickness of copper plating / MP-11 大缸外经尺寸 OD of Barrel dimensional check / MP-12 不允许焊接修补 No repair allowed  |
| 32 | MP - 外缸接头 Barrel Clevis | `MultiSelectField` |  | - | 选项: MP -BC-1 验证下料长度尺寸  Cut length dimension  / MP -BC-2 热处理 - Heat treatment process monitor / MP -BC-3 硬度检测 Hardness test  / MP -BC-4 粗加工尺寸 Rough machining dimensions / MP-BC-5 细加工尺寸 Fine mahcining dimension  / MP -BC-6 外经尺寸 OD dimension |
| 33 | MP - 进液管 Stack pipe and POCV | `MultiSelectField` |  | - | 选项: MP-SP-1  确认管道清洁 Pipe Cleaniness / MP-SP-2 POCV 板加工尺寸 POCV mounting plate dimension  |
| 34 | MP - 外缸底 Barrel Base | `MultiSelectField` |  | - | 选项: MP-BB-1 尺寸符合工艺卡 Length dimension according to process card / MP-BB-2 热处理温度 Heat treatment temperature and duration  / MP-BB-3 表面硬度  Hardness test  / MP-BB-4 粗加工尺寸 Rough machining dimension  / MP-BB-5 细加工尺寸 Final machining dimensions |
| 35 | PA - 焊前组装 Pre weld assembly  | `MultiSelectField` |  | - | 选项: PA1 - 跟踪号 traceability number  / PA2- 钢板按工艺卡提供 Plate supplied as per process card  / PA3 - WPS 和工作站对应 焊工板信息 WPS located work station and welder board  / PA4 - 焊工姓名资格 机器人工 Robotic and manual welder qualification  / PA5 - 焊材记录 Record of consumable  / PA6 - 焊接位置清洁 Cleaniness of weld prep sites / PA7 - 定位焊位置 Tag weld location / PA8 - 定位焊WPS 预热 tag weld WPS to be verified including preheat requirement  / PA9 -焊接根部检查 Weld root inspection  / PA 10 - 机器焊接前接头检测 - Robotic welding joint inspection  / PA 11- 热风枪校准 Heat Torch calibration / PA12 - 预热温度 - Preheat according to WPS / PA 13 - 焊接过程加热温度 速度 Interpass temp, feed rate according to WPS  / PA 14 - 启停焊点按图纸机型 Stop and start locations / PA 15- 电压 电流焊丝规格 - Voltage, Current and Consumable / PA 16 - VT质量评估 VT of weld according to specifications ISO 5817 / PA17 -VT 结构焊缝评估 Structrual assessment to ISO9712  / PA18 - Dimension 重要尺寸 critical dimension measurement |
| 36 | PA -  掩护梁 焊前组装 Pre weld assembly Caving Shield | `MultiSelectField` |  | - | 选项: PA1 - 跟踪号 traceability number  / PA2- 钢板按工艺卡提供 Plate supplied as per process card  / PA3 - WPS 和工作站对应 焊工板信息 WPS located work station and welder board  / PA4 - 焊材等级 Welding wire grade record  / PA5 - 焊材记录 Record of consumable  / PA6 - 焊接位置清洁 Cleaniness of weld prep sites / PA7 - 定位焊位置 Tag weld location / PA8 - 定位焊WPS 预热 tack weld WPS to be verified including preheat requirement  / PA9 -关键尺寸测量  Critical dimension measurements / PA 10- 热风枪校准 Heat Torch calibration / PA11 - 预热温度 - Preheat according to WPS / PA 12 - 焊接过程加热温度 速度 Interpass temp, feed rate according to WPS  / PA 13 - 启停焊点按图纸机型 Stop and start locations / PA 14- 电压 电流焊丝规格 - Voltage, Current and Consumable / PA 15 VT焊根检查 Weld root inspection / PA 16 - 层间温度检查 Interpass temperature as per WPS / PA17 - 焊后保温 Post weld temperature as per WPS / PA 18 - VT质量评估 VT of weld according to specifications ISO 5817 / PA17 -VT 结构焊缝评估 Structrual assessment to ISO9712  / PA18 - Dimension 重要尺寸 critical dimension measurement |
| 37 | W1 - 焊接程序 1  Welding process 1 | `MultiSelectField` |  | - | 选项: W1-1 压型钢板追溯好 Traceability number of profile plates / W1-2 钢板工艺卡符合 Plates and process card cross check / W1-3 焊丝取样检测化学 - Chemical analysis of consumable  / W1-4 WPS 和焊工信息  WPS and welder info dispaly in work station / W1-5 焊工名字资格 Verify welder's name and qualification / W1-6 焊材记录 Weld cosumable record / W1-7 焊接·位置检测 Weld prep surface condition / W1-8 焊接位置和图纸对照 - Verify welding position and drawing requirement / W1-9 筋板位置 鼠孔位置 Stiffener location and moue hole location / W1-10 焊接前关键尺寸 Critical dimension measurement  / W1-11 预热温度 Preheat Temp as per WPS / W1-12 焊线根部第一道VT by Nepean first root run inspection by Nepean / W1-13 层间温度 焊接速度  Interpass temp, travelling speed / W1-14 电流 电压 热输出 Current Voltage and Heat input / W1-15 手工焊验收 Quality VT of manual welding by NL  / W1-16 加温枪校验 Heating torch calibration / W1-17 焊后保温 Post weld temperature control  / W1-18 启停电位置和工序图 - Stop start location verification / W1-19 VT 质量检查  VT quality check of final weld, including size, qulaity etc  / W1-20 复核北煤通过质量 NL  VT verification after CBMJ approval  / W1-21 MT 机器焊接头处 MT Inspection of all joint of robotic weld  / W1-22 全部预装件MT  pre-assemble component MT  / W1-23 关键尺寸 Critical dimension  |
| 38 | W2- 焊接程序 2  Welding process 2 | `MultiSelectField` |  | - | 选项: W2-1 压型钢板追溯好 Traceability number of profile plates / W2-2 钢板工艺卡符合 Plates and process card cross check / W2-3 焊丝取样检测化学 - Chemical analysis of consumable  / W2-4 WPS 和焊工信息  WPS and welder info dispaly in work station / W2-5 焊工名字资格 Verify welder's name and qualification / W2-6 焊材记录 Weld cosumable record / W2-7 定位焊位置 长度 预热WPS Tag weld location, length and Preheat  / W2-8 焊接·位置检测 Weld prep surface condition / W2-8 焊接位置和图纸对照 - Verify welding position and drawing requirement / W2-9 铸腔公差模板检查 Leg pocket profile tolerance check using template  / W2-10 焊接前关键尺寸 Critical dimension measurement  / W2-11 预热温度 Preheat Temp as per WPS / W2-12 焊线根部第一道VT by Nepean first root run inspection by Nepean / W2-13 层间温度 焊接速度  Interpass temp, travelling speed / W2-14 电流 电压 热输出 Current Voltage and Heat input / W2-15 手工焊验收 Quality VT of manual welding by NL  / W2-16 加温枪校验 Heating torch calibration / W2-17 焊后保温 Post weld temperature control  / W2-18 启停电位置和工序图 - Stop start location verification / W2-19 VT 质量检查  VT quality check of final weld, including size, qulaity etc  / W2-20 复核北煤通过质量 NL  VT verification after CBMJ approval  / W2-21 M 24hrs 机器焊接头处 MT Inspection of all joint of weld  24 after welding / W2-22 全部预装件MT  pre-assemble component MT  / W2-23 关键尺寸 Critical dimension measurement of the assembly |
| 39 | W3- 焊接程序 3 Welding process 3 | `MultiSelectField` |  | - | 选项: W3-1 压型钢板追溯好 Traceability number of profile plates / W3-2 钢板工艺卡符合 Plates and process card cross check / W3-3 焊丝取样检测化学 - Chemical analysis of consumable  / W3-4 WPS 和焊工信息  WPS and welder info dispaly in work station / W3-5 焊工名字资格 Verify welder's name and qualification / W3-6 焊材记录 Weld cosumable record / W3-7 定位焊位置 长度 预热WPS Tag weld location, length and Preheat  / W3-8 焊接位置和图���对照 - Verify welding position and drawing requirement / W3-9 关键尺寸尺寸 Critical dimension prior to weld commencement  / W3-10 焊接前关键尺寸 Critical dimension measurement  / W3-11 预热温度 Preheat Temp as per WPS / W3-12 焊线根部第一道VT by Nepean first root run inspection by Nepean / W3-13 层间温度 焊接速度  Interpass temp, travelling speed / W3-14 电流 电压 热输出 Current Voltage and Heat input / W3-15 手工焊验收 Quality VT of manual welding by NL  / W3-16 加温枪校验 Heating torch calibration / W3-17 焊后保温 Post weld temperature control  / W3-18 VT 质量检查  VT quality check of final weld, including size, qulaity etc  / W3-19 复核北煤通过质量 NL  VT verification after CBMJ approval  / W3-20 MT 机器焊接头处 MT Inspection of all joint of robotic weld  / W3-21 全部预装件MT  阿拉蕾pre-assemble component MT  / W3-22 关键尺寸 Critical dimension measurement |
| 40 | W4- 焊接程序 4 Welding process 4 | `MultiSelectField` |  | - | 选项: W4-1 压型钢板追溯好 Traceability number of profile plates / W4-2 钢板工艺卡符合 Plates and process card cross check / W4-3 焊丝取样检测化学 - Chemical analysis of consumable  / W4-4 WPS 和焊工信息  WPS and welder info dispaly in work station / W4-5 焊工名字资格 Verify welder's name and qualification / W4-6 焊材记录 Weld cosumable record / W4-7 定位焊位置 长度 预热WPS Tag weld location, length and Preheat  / W4-8 焊接位置和图纸对照 - Verify welding position and drawing requirement / W4-9 关键尺寸尺寸 Critical dimension prior to weld commencement  / W4-10 焊接前关键尺寸 Critical dimension measurement  / W4-11 预热温度 Preheat Temp as per WPS / W4-12 焊线根部第一道VT by Nepean first root run inspection by Nepean / W4-13 层间温度 焊接速度  Interpass temp, travelling speed / W4-14 电流 电压 热输出 Current Voltage and Heat input / W4-15 手工焊验收 Quality VT of manual welding by NL  / W4-16 加温枪校验 Heating torch calibration / W4-17 焊后保温 Post weld temperature control  / W4-18 VT 质量检查  VT quality check of final weld, including size, qulaity etc  / W4-19 复核北煤通过质量 NL  VT verification after CBMJ approval  / W4-20 MT 机器焊接头处 MT Inspection of all joint of robotic weld  / W4-21 全部预装件MT  阿拉蕾pre-assemble component MT  / W4-22 关键尺寸 Critical dimension measurement |
| 41 | W5- 焊接程序 5 Welding process 5 | `MultiSelectField` |  | - | 选项: W5-1 压型钢板追溯好 Traceability number of profile plates / W5-2 钢板工艺卡符合 Plates and process card cross check / W5-3 焊丝取样检测化学 - Chemical analysis of consumable  / W5-4 WPS 和焊工信息  WPS and welder info dispaly in work station / W5-5 焊工名字资格 Verify welder's name and qualification / W5-6 焊材记录 Weld cosumable record / W5-7 定位焊位置 长度 预热WPS Tag weld location, length and Preheat  / W5-8 焊接位置和图纸对照 - Verify welding position and drawing requirement / W5-9 关键尺寸尺寸 Critical dimension prior to weld commencement  / W5-10 焊接前关键尺寸 Critical dimension measurement  / W5-11 预热温度 Preheat Temp as per WPS / W5-12 焊线根部第一道VT by Nepean first root run inspection by Nepean / W5-13 层间温度 焊接速度  Interpass temp, travelling speed / W5-14 电流 电压 热输出 Current Voltage and Heat input / W5-15 手工焊验收 Quality VT of manual welding by NL  / W5-16 加温枪校验 Heating torch calibration / W5-17 焊后保温 Post weld temperature control  / W5-18 VT 质量检查  VT quality check of final weld, including size, qulaity etc  / W5-19 复核北煤通过质量 NL  VT verification after CBMJ approval  / W5-20 MT 机器焊接头处 MT Inspection of all joint of robotic weld  / W5-21 全部预装件MT  阿拉蕾pre-assemble component MT  / W5-22 关键尺寸 Critical dimension measurement |
| 42 | WB- 焊接外缸 Welding process Barrel | `MultiSelectField` |  | - | 选项: WB -1 组件追溯号 Prior to assembly traceability check / WB-2 钢板工艺卡符合 Plates and process card cross check / W5-3 焊丝取样检测化学 - Chemical analysis of consumable  / W5-4 WPS 和焊工信息  WPS and welder info dispaly in work station / W5-5 焊工名字资格 Verify welder's name and qualification / W5-6 焊材记录 Weld cosumable record / W5-7 定位焊位置 长度 预热WPS Tag weld location, length and Preheat  / W5-8 焊接位置和图纸对照 - Verify welding position and drawing requirement / W5-9 关键尺寸尺寸 Critical dimension prior to weld commencement  / W5-10 焊接前关键尺寸 Critical dimension measurement  / W5-11 预热温度 Preheat Temp as per WPS / W5-12 焊线根部第一道VT by Nepean first root run inspection by Nepean / W5-13 层间温度 焊接速度  Interpass temp, travelling speed / W5-14 电流 电压 热输出 Current Voltage and Heat input / W5-15 手工焊验收 Quality VT of manual welding by NL  / W5-16 加温枪校验 Heating torch calibration / W5-17 焊后保温 Post weld temperature control  / W5-18 VT 质量检查  VT quality check of final weld, including size, qulaity etc  / W5-19 复核北煤通过质量 NL  VT verification after CBMJ approval  / W5-20 MT 机器焊接头处 MT Inspection of all joint of robotic weld  / W5-21 全部预装件MT  阿拉蕾pre-assemble component MT  / W5-22 关键尺寸 Critical dimension measurement |
| 43 | NDT - 无损检测 | `MultiSelectField` |  | - | 选项: NDT1 - 无损人资质 NDT personel qualificaiton / NDT2 - 停止点 NDT hold NDT to be carried out 24hrs after welding　 / NDT3 - NL BV 人员独立检测　NL BV 3rd party inspection |
| 44 | SR 应力消除 Stress relief | `MultiSelectField` |  | - | 选项: 温度时间　Record temp and time |
| 45 | Bracket Mounting Locations 阀架安装位置 | `MultiSelectField` |  | - | 选项: Preheat of all lifiting lugs 环件每件都需要预热 其余不需要 / Check Locations 检查阀架位置 |
| 46 | MS -加工环节 Machining and Bracket Making | `MultiSelectField` |  | - | 选项: MS -1 机加表面光洁度　VT of machined surface finish / MS - 2 最终加工后尺寸 Crtical dimensions after final machining / MS -3 机加孔定位基准点位置　Position of bores in relation to datum point  / MS-4  侧壁圆柱度和孔跳动公差　Check cylindricity of the sidewall and run-out tolerance of bore according to drawing / MS-5 孔侧壁和跳动公差Perpendicular of bore to the sidewall and run-out  |
| 47 | BL 喷砂 Blasting | `MultiSelectField` |  | - | 选项: 喷砂粗糙度是否达标 Verification of blasting surface finish 　 |
| 48 | PT 喷漆 Painting | `MultiSelectField` |  | - | 选项: PT-1 温度湿度检测　Check humidity and temperature comply to procedure / PT-2 涂装前检查表面清洁度粗糙度　Check surface cleaniness and finish　 / PT-3 涂装前检查底漆使用　湿漆厚度检测　Inspect for use of waterborne quick drying expoxy thick paste primer wet coat thickness  / PT-４　底漆干漆厚度检测　primer dry coat thickness  / PT-5　外漆湿干漆厚度　Top coating thickness wet and dry |
| 49 | 详情 | `TextareaField` |  | - |  |

## 2. ITP - Job Planning Cylinder - 油缸

- **类型**: `process`
- **UUID**: `FORM-3E487B9448A54F6BB84333681077A00CFU97`
- **字段数**: 49

| # | 字段名 | 类型 | 必填 | 容器 | 选项/关联 |
|---|---|---|---|---|---|
| 1 | 监理 Inspector | `SelectField` |  | - |  |
| 2 | QA/QC 序号 | `SerialNumberField` |  | - |  |
| 3 | 工件 Component | `MultiSelectField` |  | - | 选项:  液压支架立柱 Leg Cylinder / 平衡油缸 Compensation Cylinder / 抬底油缸 Base Lift Cylinder / 推进油缸 Advancing Cylinder / 一级护帮油缸 - Primary Flipper Cylinder / 二级护帮油缸 - Secondary Flipper Cylinder / 侧护板油缸 - Side Shield Cylinder / 防倒油缸 - Anti-Topple Cylinder |
| 4 | ITP - Leg Cylinder 液压支架立柱 | `MultiSelectField` |  | - | 选项: B - 原材料 Barrel  / BB - 原材料 Barrel Base / MAS - 原材料 中缸 Major Stage / MIS - 原材料 Minor Stage / O - 其他 Other / MP1 - 材料加工 大缸底 Barrel Base / MP2 - 材料加工 进液管 Stack Pipe/POCV Mount / MP3 - 材料加工 中钢 Material Process  Major Stage  / MP4 - 材料加工 活柱 Material Prcoess Minor Stage  / MP5 - 材料加工 缸盖 Material Prcoess Gland Nut / WB - 焊接 Welding  Barrel / WM - 焊接 中缸 Welding Major Stage / NDTB - 无损大缸 NDT Barrell / NDTM -无损中缸 - NDT Major Stage / FM/B - 最终加工 大缸 Final machining Stage / FM/MAS- 最终加工中缸 Final machining Major stage / AS1 - 底阀安装 Blipper valve assembly / AS2 - 组装 Assembly  / FT - 公能测试 Function test  / BL - 喷砂 Blasting / P - 喷漆 Painting / New Option / 新选项 |
| 5 | ITP - Compensation Cylinder 平衡油缸 | `MultiSelectField` |  | - | 选项: B - 原材料 外缸 Barrel  / R - 原材料 杆 - Raw Material Rod / BB-Cyl 钢底 - Raw Material Barrel Base -Cylinder / OT - Cyl 材料其他 / MP3 - 材料加工 最终机加 - Final machining - Barrell / MP4 - 材料加工 活塞  Material Process Piston / MP5 - 材料加工 缸盖 Material Prcoess Gland Nut / MP/B Cyl - 材料处理-外缸 普通油缸 / MP-BC 材料处理 外缸接头 Material Process Barrell Clevis / MP-POCV Cyl 材料加工 进液管/POCV  Stack Pipe and POCV material process / WB-Cyl 焊接-外缸 Barrel Cylinders / NDT - Cyl 无损检测 NDT Inspection / FM-B Cyl z最终加工阶段-外缸 Final Machining Barrel Cylinder / MP - R Cyl 材料加工 - 活塞杆 Rod Process / MP-P 材料处理-活塞 Piston Process Cylinder / MP-GN Cyl 材料处理-缸盖 Gland Nut Process Cylinder / AS - 组装 Assembly / FT - 公能测试 Function test  / BL - 喷砂 Blasting / P - 喷漆 Painting / 新选项 |
| 6 | ITP - Base Lift Cylinder 抬底油缸 | `MultiSelectField` |  | - | 选项: B - 原材料 外缸 Barrel  / BB - 原材料 外缸底 Barrel Base / BC - 原材料 活塞杆 - Rod / P - 原材料 活塞 Raw Material Piston / GN Cyl - 原材料 缸盖 - Raw Material Gland Nut / O - 其他 Other / MP - B Cyl 材料处理外缸 - Barrel Material Process / MP - BE 材料加工 外缸底 Barrel End / W - B 外缸焊接 Welding Barrel / NDT - 无损检验 - NDT inspection / MP3 - 最终机加 外缸- Final machining - Barrell / MP4 - 材料加工 活塞  Material Process Piston / MP- R 材料加工 杆 - Material Process Rod / MP5 - 材料加工 缸盖 Material Prcoess Gland Nut / AS - 组装 Assembly / FT - 公能测试 Function test  / BL - 喷砂 Blasting / P - 喷漆 Painting / 新选项 |
| 7 | ITP - Advance Cylinder 推进油缸 | `MultiSelectField` |  | - | 选项: B - 原材料 外缸 Barrel  / BB - 原材料 外缸底 Barrel Base / BC - 原材料 活塞杆 - PistonRod / O - 其他 Other / MP Cyl - 材料处理 外缸 Material Process Barrel / MP - M 材料加工 多通块 Material Process Manifold / W - B 外缸焊接 Welding Barrel / NDT - 无损检验 - NDT inspection / MP3 - 材料加工 最终机加 - Final machining - Barrell / MP-R Cyl 材料加工 - 活塞杆 Material Processing Rod Cyl / MP4 - 材料加工 活塞  Material Process Piston / MP5 - 材料加工 缸盖 Material Prcoess Gland Nut / AS - 组装 Assembly / FT - 公能测试 Function test  / BL - 喷砂 Blasting / P - 喷漆 Painting / 新选项 |
| 8 | ITP -Primary Flipper Cylinder 一级互帮油缸 | `MultiSelectField` |  | - | 选项: B - 原材料 外缸 Barrel  / BC - 原材料 活塞杆 - PistonRod / BB - 原材料 外缸底 Barrel Base / O - 其他 Other / MP Cyl - 材料处理 外缸 Material Process Barrel / MP - M 材料加工 多通块 Material Process Manifold / MP- Barrel Clevis 外缸连接头 / W - B 外缸焊接 Welding Barrel / NDT - 无损检验 - NDT inspection / MP3 - 材料加工 最终机加 - Final machining - Barrell / MP-R Cyl 材料加工 - 活塞杆 Material Processing Rod Cyl / MP4 - 材料加工 活塞  Material Process Piston / MP5 - 材料加工 缸盖 Material Prcoess Gland Nut / AS - 组装 Assembly / FT - 公能测试 Function test  / BL - 喷砂 Blasting / P - 喷漆 Painting |
| 9 | ITP - Secondary Flipper Cylinder 二级互帮油缸 | `MultiSelectField` |  | - | 选项: B - 原材料 外缸 Barrel  / BC - 原材料 活塞杆 - PistonRod / BB - 原材料 外缸底 Barrel Base / O - 其他 Other / MP Cyl - 材料处理 外缸 Material Process Barrel / MP - M 材料加工 多通块 Material Process Manifold / MP- Barrel Clevis 外缸连接头 / W - B 外缸焊接 Welding Barrel / NDT - 无损检验 - NDT inspection / MP3 - 材料加工 最终机加 - Final machining - Barrell / MP-R Cyl 材料加工 - 活塞杆 Material Processing Rod Cyl / MP4 - 材料加工 活塞  Material Process Piston / MP5 - 材料加工 缸盖 Material Prcoess Gland Nut / AS - 组装 Assembly / FT - 公能测试 Function test  / BL - 喷砂 Blasting / P - 喷漆 Painting |
| 10 | ITP - Side Shield Cylinders - 侧护板油缸 | `MultiSelectField` |  | - | 选项: B - 原材料 外缸 Barrel  / BC - 原材料 活塞杆 - PistonRod / BB - 原材料 外缸底 Barrel Base / O - 其他 Other / MP Cyl - 材料处理 外缸 Material Process Barrel / MP - M 材料加工 多通块 Material Process Manifold / MP- Barrel Clevis 外缸连接头 / W - B 外缸焊接 Welding Barrel / NDT - 无损检验 - NDT inspection / MP3 - 材料加工 最终机加 - Final machining - Barrell / MP-R Cyl 材料加工 - 活塞杆 Material Processing Rod Cyl / MP4 - 材料加工 活塞  Material Process Piston / MP5 - 材料加工 缸盖 Material Prcoess Gland Nut / AS - 组装 Assembly / FT - 公能测试 Function test  / BL - 喷砂 Blasting / P - 喷漆 Painting |
| 11 | ITP - Anti Topple Cylinders - 防倒油缸 | `MultiSelectField` |  | - | 选项: B - 原材料 外缸 Barrel  / BC - 原材料 活塞杆 - PistonRod / BB - 原材料 外缸底 Barrel Base / O - 其他 Other / MP Cyl - 材料处理 外缸 Material Process Barrel / MP- Barrel Clevis 外缸连接头 / MP Stack pipe POCV Mount  进液管 POCV座 / W - B 外缸焊接 Welding Barrel / NDT - 无损检验 - NDT inspection / MP3 - 材料加工 最终机加 - Final machining - Barrell / MP-R Cyl 材料加工 - 活塞杆 Material Processing Rod Cyl / MP4 - 材料加工 活塞  Material Process Piston / MP5 - 材料加工 缸盖 Material Prcoess Gland Nut / AS - 组装 Assembly / FT - 公能测试 Function test  / BL - 喷砂 Blasting / P - 喷漆 Painting / 新选项 |
| 12 | B - 原材料大缸 -Raw Material Barrel | `MultiSelectField` |  | - | 选项: B -1 来料和技术协议检查 - Incoming Material verification agaisnt technical agreement  / B -2 VT 大缸目视 for visible deformation and bending or cracking / B -3 每等级厚度取样内检 追溯编号 Test sample taken for internal recheck, traceability check, mechancial and chemistry test  / B-4 NL随机抽样第三方检测 NL random material sample for 3rd party material check / B-5 内部生产阀架 - 板材符合工艺卡  All brackets made by CBMJ shall have raw material plate checked  / B-6 分包阀架 - 符合图纸要求 Check all subcontracted brackets, verification against drawing required  |
| 13 | BB - 原材料大缸底- Raw Material Barrel Base | `MultiSelectField` |  | - | 选项: BB -1 来料检查 Incoming material check agaisnt techncial specs / BB  -2 VT BV 加目视 尺寸 Visual and dimension / BB-3 复检取样和追溯性 Traceability of material retest sampling process   / BB-4 NL人员取样送第三方检测 Random smapling by NL personnel for 3rd Party testing / BB-5 阀架检查板材等级 In-house bracketing and plate mateiral grade  / BB-6 分包商核实阀架刚才等级 Subcontracted bracketing material reviews |
| 14 | BB Cyl - 原材料缸底 油缸- Raw Material Barrel Base Cylinder | `MultiSelectField` |  | - | 选项: BB -1 来料检查 Incoming material check agaisnt techncial specs / BB  -2 VT BV 加目视 尺寸 Visual and dimension / BB-3 复检取样和追溯性 Traceability of material retest sampling process   |
| 15 | MAS -原材料中缸- Raw Material Major Stage
 | `MultiSelectField` |  | - | 选项: MAS-1 来料检查 Incoming material check agaisnt techncial specs / MAS  -2 VT BV 加目视 尺寸 Visual and dimension / MAS-3 复检取样和追溯性 Traceability of material retest sampling process   / MAS-4 NL人员取样送第三方检测 Random smapling by NL personnel for 3rd Party testing |
| 16 | PS - 原材料活塞- Piston | `MultiSelectField` |  | - | 选项: PS -1 材料证书 Certificate number / PS -2 每批每供应商取样内检 Internal retest every batch/supplier  / PS-3 第三方随机检测 3rd party material testing  |
| 17 | R - 原材料活塞杆- Rod | `MultiSelectField` |  | - | 选项: PS -1 材料证书 Certificate number / PS -2 每批每供应商取样内检 Internal retest every batch/supplier  / PS-3 第三方随机检测 3rd party material testing  |
| 18 | MIS - 原材料活柱-Raw Material Minor Stage | `MultiSelectField` |  | - | 选项: MIS -1 材料证书 - Material Certificate / MIS -2 BV加VT 中缸目视  Minor stage VT for bending, defomraiton or cracking  / MIS -3 取样内检 追溯编号 Test sample taken for internal recheck, traceability check, mechancial and chemistry test  / MIS-4 NL随机抽样第三方检测 NL random material sample for 3rd party material check |
| 19 | O - 其他材料 Other | `MultiSelectField` |  | - | 选项: O-1 缸盖材料取样分析 Gland nut material for chem  / O-2 密封件 Seal kit verfication  / O-3 进液钢管才 Stack pie steel against spec  |
| 20 | MP/B- 材料处理 大缸 - Material Process - Barrell | `MultiSelectField` |  | - | 选项: MP-1 下料尺寸符合工艺卡 Cut length dimensions  / MP-2 UT   / MP-3 热处理 Heat treatment prcoess control  / MP-4 表面硬度 Surface hardness  / MP-5 热处理机械性能, 冲击，硬度，化学. Mechanical testing - impact, hardness and chemistry  / MP-6 粗加工尺寸 Rough machining dimension / MP-7 验证精镗尺寸 Fine boring dimension / MP-8 密封区域和螺纹尺寸  Seal Dimension and glan nut thread dimension / MP-9 VT 镀铜表面光洁度 Copper coating finish  / MP-10 镀铜厚度 coating thickness of copper plating / MP-11 大缸外经尺寸 OD of Barrel dimensional check / MP-12 不允许焊接修补 No repair allowed  |
| 21 | MP/MAS - 材料处理 中缸 - Material Process - Major Stage | `MultiSelectField` |  | - | 选项: MP/MAS-1 下料长度 Cut length according to process card / MP/MAS-2 热处理后UT  Carry out UT after heat treatment / MP/MAS-3  热处理过程监控 Monitor heat treatment process / MP/MAS-4  硬度检测 Hardness test  硬度检测 Hardness test  1-10根 每150mm  圆周4点 24-28 测试位置  11-64 每25-mm 圆周4点 12-16测试点  / MP/MAS-5 机械测试 mechanical testing after HT / MP/MAS-6 粗加后尺寸 Rough machining dimensional cehck / MP/MAS-7 堆焊区做UT Weld overlay region UT  / MP/MAS-7 精镗尺寸 Fine boring according to prcoess card / MP/MAS-8 堆焊区域做硬度4点 Weld overlay region to carry out hardness test  / MP/MAS-9 精镗尺寸 Bording dimension / MP/MAS-10 密封区和缸盖螺纹尺寸 Seal area and galnd nut thread check  / MP/MAS-11 镀铜表面光洁度  Copper planing surface finsih  / MP/MAS-12 激光熔覆厚度  前后外径区别 Dimensional difference to determine cladding thickness  / MP/MAS-13 外径 内径尺寸 OD and ID verification / MP/MAS-14 不允许补焊 No weld repair |
| 22 | MP/POCV- 材料处理 进液管POCV - Material Process - POCV and Stack Pipe | `MultiSelectField` |  | - | 选项: MP/POCV-1 确认管道清洁无锈 Pipe is clean and free of rust / MP/POCV-2 验证POCV安装板加工尺寸 Verify machining dimensions of the POCV Mounting plate |
| 23 | MP/MIS - 材料处理 活柱· - Material Process - Ｍinor Stage | `MultiSelectField` |  | - | 选项: MP/MIS-1 下料长度 Cut length according to process card / MP/MIS-2  热处理过程监控 Monitor heat treatment process / MP/MIS-3 热处理后UT  Carry out UT after heat treatment / MP/MIS-4  硬度检测 Hardness test  1-10根 每150mm  圆周4点 24-28 测试位置  11-64 每25-mm 圆周4点 12-16测试点  / MP/MIS-5 机械测试 mechanical testing after HT / MP/MIS-6 粗加后尺寸 Rough machining dimensional cehck / MP/MIS-7 堆焊区做UT Weld overlay region UT  / MP/MIS-7 精镗尺寸 Fine boring according to prcoess card / MP/MIS-8 堆焊区域做硬度4点 Weld overlay region to carry out hardness test  / MP/MIS-9 密封区和缸盖螺纹尺寸 Seal area and galnd nut thread check  / MP/MIS-10 熔覆表面光洁度  Laser cladding surface finsih  / MP/MIS-11 激光熔覆厚度  前后外径区别 Dimensional difference to determine cladding thickness  / MP/MIS-12 柱头制作半径和销孔 - Dome radius and pin retainer holes / MP/MIS-13 柱头螺纹深度- Dome thread depth and condition / MP/MIS-14 钻孔无屑　Drill hole cleanines  / MP/MIS-15 钻孔交叉点检查对照图纸　bore drilling intersection points according to drawing |
| 24 | MP/GN - 材料处理 缸盖· - Material Process -　Gland Nut | `MultiSelectField` |  | - | 选项: MP/GN-1 下料长度 Cut length according to process card / MP/GN-2  热处理过程监控 Monitor heat treatment process / MP/GN-3 热处理后UT  Carry out UT after heat treatment / MP/GN-4  硬度检测 Hardness test / MP/GN-5 机械测试 mechanical testing after HT / MP/GN-6 粗加后尺寸 Rough machining dimensional cehck / MP/GN-7 精加工尺寸 Fine boring according to prcoess card / MP/GN-8 熔覆表面光洁度  Laser cladding surface finsih  |
| 25 | MP/GN Cyl - 材料处理 缸盖 油缸· - Material Process -　Gland Nut Cylinder | `MultiSelectField` |  | - | 选项: MP/GN-1 下料长度 Cut length according to process card / MP/GN-2  热处理过程监控 Monitor heat treatment process / MP/GN-3 热处理后UT  Carry out UT after heat treatment / MP/GN-4  硬度检测 Hardness test / MP/GN-5 机械测试 mechanical testing after HT / MP/GN-6 粗加后尺寸 Rough machining dimensional cehck / MP/GN-7 精加工尺寸 Fine boring according to prcoess card / MP/GN-8 表面光洁度  surface finsih  |
| 26 | MP/R Cyl- 材料处理 杆  - Material Process - Rod | `MultiSelectField` |  | - | 选项: MP-1 下料尺寸符合工艺卡 Cut length dimensions  / MP-2 热处理 Heat treatment prcoess control  / MP-3 UT   / MP-4 表面硬度 Surface hardness  / MP-5 热处理机械性能, 冲击，硬度，化学. Mechanical testing - impact, hardness and chemistry  / MP-6 粗加工尺寸 Rough machining dimension / MP-7 验证精镗尺寸 Fine boring dimension / MP-8 表面光洁度和缺陷  Inspect surface for imperfection and surface finish  |
| 27 | MP/R BL - 材料处理 杆  - Material Process - Rod advance and base lift | `MultiSelectField` |  | - | 选项: MP-1 下料尺寸符合工艺卡 Cut length dimensions  / MP-2 热处理 Heat treatment prcoess control  / MP-3 UT   / MP-4 表面硬度 Surface hardness  / MP-5 热处理机械性能, 冲击，硬度，化学. Mechanical testing - impact, hardness and chemistry  / MP-6 粗加工尺寸 Rough machining dimension / MP-7 验证精镗尺寸 Fine boring dimension / MP-8 活塞孔尺寸在公差范围 Rod hole dimenions within tolerance / MP-9 表面光洁度和缺陷  Inspect surface for imperfection and surface finish  |
| 28 | MP/P Cyl- 材料处理 活塞- Material Process - Piston | `MultiSelectField` |  | - | 选项: MP-1 下料尺寸符合工艺卡 Cut length dimensions  / MP-2 热处理 Heat treatment prcoess control  / MP-3 UT   / MP-4 表面硬度 Surface hardness  / MP-5 热处理机械性能, 冲击，硬度，化学. Mechanical testing - impact, hardness and chemistry  / MP-6 粗加工尺寸 Rough machining dimension / MP-7 验证精镗尺寸 Fine boring dimension / MP-8 表面光洁度和缺陷  Inspect surface for imperfection and surface finish  |
| 29 | MP/P 材料处理 外缸连接头  Material Process Barrel Celvis  | `MultiSelectField` |  | - | 选项: MP-1 下料尺寸符合工艺卡 Cut length dimensions  / MP-2 热处理 Heat treatment prcoess control  / MP-4 表面硬度 Surface hardness  / MP-5 验证粗加工尺寸。Verify the dimensions during rough machining / MP-6 粗加工尺寸 Rough machining dimension / MP-7 验证精加工尺寸 Fine machining dimension / MP-8 表面光洁度和缺陷  Inspect surface for imperfection and surface finish  |
| 30 | MP - 外缸底 Barrel Base | `MultiSelectField` |  | - | 选项: MP-BB-1 尺寸符合工艺卡 Length dimension according to process card / MP-BB-2 热处理温度 Heat treatment temperature and duration  / MP-BB-3 表面硬度  Hardness test  / MP-BB-4 粗加工尺寸 Rough machining dimension  / MP-BB-5 细加工尺寸 Final machining dimensions / MP-BB-6 外径尺寸 Outer diameter measurements |
| 31 | MP - 外缸接头 Barrel Clevis | `MultiSelectField` |  | - | 选项: MP -BC-1 验证下料长度尺寸  Cut length dimension  / MP -BC-2 热处理 - Heat treatment process monitor / MP -BC-3 硬度检测 Hardness test  / MP -BC-4 粗加工尺寸 Rough machining dimensions / MP-BC-5 细加工尺寸 Fine mahcining dimension  / MP -BC-6 外经尺寸 OD dimension |
| 32 | MP - 多通块 Material Process Manifold | `MultiSelectField` |  | - | 选项: MP -M-1 尺寸安装面粗糙度 Verify dimensions and surface finish of the mounting face  |
| 33 | BW  - 大缸焊接  - Barrel Welding | `MultiSelectField` |  | - | 选项: BW -1组装前组件 追溯号 Verify component traceability prior to assembly  / BW-2 组件工艺卡符合 Components and process card cross check / BW-3 工作站展示 - display of process card, WPS and drawing on the workstation  / BW-4 焊工名字资格 Verify welder's name and qualification / BW-5 BV 记录焊材 Record the grade and batch# of consumable  / BW-6 焊接·位置检测 Weld prep surface condition / BW-7 焊接前尺寸 - Pre-weld dimension  / BW-8 预热温度 Preheat Temp as per WPS / BW-9 电压电流 焊丝 Voltage and current and consumable  / BW-10 层间温度 焊接速度  Interpass temp, travelling speed / BW-11 电流 电压 热输出 Current Voltage and Heat input / BW-12 加温枪校验 Heating torch calibration / BW-13  焊后热处理 PWHT / BW-14 目测焊接质量 Visual inspection as per ISO5817  每一道工序之前确定焊缝适用性 Inspection of each weld run on the structure prior to the next process |
| 34 | MASW  - 中缸焊接  - Major Stage Welding | `MultiSelectField` |  | - | 选项: BW -1组装前组件 追溯号 Verify component traceability prior to assembly  / BW-2 组件工艺卡符合 Components and process card cross check / BW-3 工作站展示 - display of process card, WPS and drawing on the workstation  / BW-4 焊工名字资格 Verify welder's name and qualification / BW-5 焊材记录 Weld cosumable record / BW-6 焊接·位置检测 Weld prep surface condition / BW-7 焊接前尺寸 - Pre-weld dimension  / BW-8 预热温度 Preheat Temp as per WPS / BW-9 电压电流 焊丝 Voltage and current and consumable  / BW-10 层间温度 焊接速度  Interpass temp, travelling speed / BW-11 电流 电压 热输出 Current Voltage and Heat input / BW-12 加温枪校验 Heating torch calibration / BW-13  焊后热处理 PWHT / BW-14  目测焊缝质量和尺寸 每道焊缝适用性确定后方可进入下一道工序  VT for welding quality and dimension, suitability of each weld on the structure prior to the next process |
| 35 | NDT/B - 大缸NDT-Barrell NDT | `MultiSelectField` |  | - | 选项: NDT/B-1 检验员资格 Qualification of inspectors / NDT/B-2 Hold Point 间隔24小时NDT 24hrs after weld completion to conduct NDT / NDT/B-3  加工前 根据无损检验规定对所指定焊缝进行无损检验 NDT all welds nomintaed in the agreed and signed off NDT Plane prior to machining stage.    / NDT/B-4 BV NL独立探伤复验  - BV NL inspector to validate NDT by independent testing |
| 36 | NDT/MAS - 中缸NDT-Major Stage NDT | `MultiSelectField` |  | - | 选项: NDT/MAS-1 检验员资格 Qualification of inspectors / NDT/MAS-2 Hold Point 间隔24小时NDT 24hrs after weld completion to conduct NDT / NDT/MAS-3 加工阶段前根据无损计划规定对焊缝做NDT  NDT all welds nominated in agreed and assigned off NDT Plan  / NDT/MAS-4 BV NL独立探伤复验  - BV NL inspector to validate NDT by independent testing |
| 37 | NDT - 无损检测 | `MultiSelectField` |  | - | 选项: NDT1 - 无损人资质 NDT personel qualificaiton / NDT2 - 停止点 NDT hold NDT to be carried out 24hrs after welding　 / NDT3 - NL BV 人员独立检测　NL BV 3rd party inspection |
| 38 | FM/B- 最终加工大缸 - Final Machining - Barrell | `MultiSelectField` |  | - | 选项: FM/B-1 关键尺寸 Critical dimension measurement / FM/B-2 外径尺寸 - OD dimension / FM/B-3 液压钻孔 Hydraulic Drill hole according to process card  / FM/B-4 螺纹深度 Depth of threaded holes  / FM/B-5 VT POCV 安装版光洁度 Surface finish of POCV mounting pannel / FM/B-6 部分机加表面光洁度 - Verifiy surface finish of machined surfaces  / FM/B-7 VT 进液管无加工屑 No swarf in stack pipe  |
| 39 | FM/B Cyl - 最终加工外缸 - Final Machining - Barrell Cylinders | `MultiSelectField` |  | - | 选项: FM/B cyl-1 关键尺寸 Critical dimension measurement / FM/B cyl-2   杆孔之村 Barrel rod hole dimension  / FM/B cyl-3 外缸外径 OD of Barrel / FM/B cyl-4 验证钻孔和工艺卡统一 Verify drill holes are inline with process card / FM/B cyl-5 螺纹孔深度 Check drill hole depth / FM/B cyl-6 VT POCV安装板光洁度 Verify POCV plate surface finish  / FM/B cyl-7 VT 进液管无加工屑 No swarf in stack pipe  / FM/B cyl-8  VT进液管无缺陷碎屑  Stack pipe free of swarf or imperfection |
| 40 | FM/BL B - 最终加工抬底外缸 - Final Machining - Barrell Base Lift | `MultiSelectField` |  | - | 选项: FM/B cyl-1 关键尺寸 Critical dimension measurement / FM/B cyl-2   杆孔之村 Barrel rod hole dimension  / FM/B cyl-3 外缸外径 OD of Barrel / FM/B cyl-4 验证钻孔和工艺卡统一 Verify drill holes are inline with process card / FM/B cyl-5 螺纹孔深度 Check drill hole depth / FM/B cyl-6 VT POCV安装板光洁度 Verify POCV plate surface finish  / FM/B cyl-7 VT 进液管无加工屑 No swarf in stack pipe  / FM/B cyl-8  VT进液管无缺陷碎屑  Stack pipe free of swarf or imperfection |
| 41 | FM/MAS - 最终加工中缸 - Final Machining - Major Stage | `MultiSelectField` |  | - | 选项: FM/MAS-1 关键尺寸 Critical dimension measurement / FM/MAS-2 内外径尺寸 - ID　OD dimension / FM/MAS-3 验证钻孔 Drilling accruacy according to process card   / FM/MAS-4 螺纹深度 Depth of threaded holes  / FM/MAS-5 部分机加表面光洁度 - Verifiy surface finish of machined surfaces  |
| 42 | AS/BV - 底阀安装　Blipper Valve Assembly
 | `MultiSelectField` |  | - | 选项: AS/BV-1 组件擦拭清洁　thorough cleaning of the components prior to assembly / AS/BV-2 检查密封件安装方向和支撑０型圈是否安装　Orientation of the seal and the support o-ring is installed / AS/BV-3 组装挡板阀期间　测量施加扭矩　torque measurement when installing the valve  / AS/BV-4 底阀底部任何瑕疵做检查记录序号 detailed review of bottom of valve for any imperfections and record the serial #　 / AS/BV-５卡簧尺寸和图纸对比　Verify circlip dimensions against drawing |
| 43 | AS/L- 支架安装 Assembly Leg | `MultiSelectField` |  | - | 选项: AS/L - 1 O型圈和密封件类型　Review of the o-ring and seal types to verify they are the same as per test cylinder seals  / AS/L - 2 紧固件审查对照图纸　验证等级和类型　Review fasteners, verify grade and thread type / AS/L - 3 记录组装油缸部件卡片　Record all components being used through assembly record / AS/L - ４　油缸深度清洁ＮＬ见证　deep cleaning of all components  / AS/L - 5 自视检查进液管全程无污染　VT  ensure stack pipe free of contamination  / AS/L-6 产品详细检查　清洁干净　Complete detailed inspection ensure cleaniness / AS/L - 7 油缸部件无灰尘沙子　All cylinders free from dust or sand / AS/L - 8 检查装配高符合微生物奎克装配膏　Assembly grease used is according with the biocide Quaker Grease / AS/L - 9 安装指示板确保密封圈安装方向　Verfiy installation orientation according to instructions  / AS/L - 10 检查已按照生产图纸安装底阀　Inspect blipper valve was installed according to drawing / AS/L - 11 组装人员记录　record assembly personnel  / AS/L-12 适量润滑用在密封圈　Verify seals have been installed with a suitable amount of assembly grease / AS/L - 13 每个缸盖扭矩　Record all gland nut torque  / AS/L - 14 缸盖固定螺钉安装扭矩检查-Verify gland nut gurb screw installated and chekc torque  / AS/L - 15 压型阀架按照工艺表面处理完成　All profiled brackets are surface prepped and completed as per CBMJ procedure / AS/L-16 切割后检查阀架边缘光洁度，夹杂　 Inspect bracket edge finish after cutting check inclusion and surface finish  / AS/L - 17 验证阀架要求都高　严格遵循图纸要求　Verify brackets are consicely consistent with drawing with high quality workmanship / AS/L - 18 阀架盖板和防护架焊缝目检　确保位置一致　VT of bracket/cover and guard weldment ensure good appearahcne free from defect and location / AS/L-19 根据生产图纸，平行度等测量阀架几何尺寸　Measure bracket dimension accoridng to drawing,ensure flatness  / AS/L - -20 根据图纸检查阀板弯曲半径位置和值　inspect bracket plate for bending location and radius value according to drawing / AS/L - 21 阀架设备焊接后测量关键尺寸　Mesuring critical dimensions after welding of bracket equipement  |
| 44 | AS/Cyl- 油缸安装 Assembly Cylinders | `MultiSelectField` |  | - | 选项: AS/L - 1 O型圈和密封件类型　Review of the o-ring and seal types to verify they are the same as per test cylinder seals  / AS/L - 2 紧固件审查对照图纸　验证等级和类型　Review fasteners, verify grade and thread type / AS/L - 3 记录组装油缸部件卡片　Record all components being used through assembly record / AS/L - ４　油缸深度清洁ＮＬ见证　deep cleaning of all components  / AS/L - 5 自视检查进液管全程无污染　VT  ensure stack pipe free of contamination  / AS/L-6 产品详细检查　清洁干净　Complete detailed inspection ensure cleaniness / AS/L - 7 油缸部件无灰尘沙子　All cylinders free from dust or sand / AS/L - 8 检查装配高符合微生物奎克装配膏　Assembly grease used is according with the biocide Quaker Grease / AS/L - 9 安装指示板确保密封圈安装方向　Verfiy installation orientation according to instructions  / AS/L - 10 检查已按照生产图纸安装底阀　Inspect blipper valve was installed according to drawing / AS/L - 11 组装人员记录　record assembly personnel  / AS/L-12 适量润滑用在密封圈　Verify seals have been installed with a suitable amount of assembly grease / AS/L - 13 每个缸盖扭矩　Record all gland nut torque  / AS/L - 14 压型阀架按照工艺表面处理完成　All profiled brackets are surface prepped and completed as per CBMJ procedure / AS/L-15 切割后检查阀架边缘光洁度，夹杂　 Inspect bracket edge finish after cutting check inclusion and surface finish  / AS/L - 16 验证阀架要求都高　严格遵循图纸要求　Verify brackets are consicely consistent with drawing with high quality workmanship / AS/L - 17 阀架盖板和防护架焊缝目检　确保位置一致　VT of bracket/cover and guard weldment ensure good appearahcne free from defect and location / AS/L-18 根据生产图纸，平行度等测量阀架几何尺寸　Measure bracket dimension accoridng to drawing,ensure flatness  / AS/L -19 根据图纸检查阀板弯曲半径位置和值　inspect bracket plate for bending location and radius value according to drawing / AS/L - 20 阀架设备焊接后测量关键尺寸　Mesuring critical dimensions after welding of bracket equipement  |
| 45 | HFT/L - 功能测试 立柱　Function test -Leg | `MultiSelectField` |  | - | 选项: HFT/L-1A NL提供指令设立压力功能测装备大厅　Hydraulic function testing assembly hall to be setup inline with nominated directive provided by NL / HFT/L-1B 通过压力检车过滤站回流过滤器状况，确保无降压。出超额　需更换。check condition of the return filter in the filter station via pressure indicator to ensure no pressure drop across the filter. Replacement required if pressure drop exceeds nominated allowance in the manual / HFT/L-2A 完成流体检验平缺没批测试立柱取一个式样测试　Complete a fluid inspection and take a sample for examination for each batch of cylinders going through the testing program / HFT/L-2B 便携式清洁检测仪PCM记录测试结果　PCM to be set up for recording of testing results  / HFT/L-3 检查阀或测试量具的装配面　Check fitment of the interfacing valve block or test guage / HFT/L-4 检查油缸商密封无划痕　Check sealing face on the cylinders are from from scratches  / HFT/L-5 检查安全阀安装　Check fitment of safety valves  / HFT/L-6 测试支架油缸之前　测试罐液体替换新液　Before testing PRS the fluid in the testing tank is to be repalced with new storage fluid  / HFT/L-７测试油缸前　油缸进行完整周期伸缩，油缸液体经过滤器清洁　过滤残留　Prior to testing cylinders, thes cylinders are to be extended and retraced in a full cycle with the fluid going through a set of return filter to capture contaminant  / HFT/L-8 油缸在全行程延申 达到屈服极限压力情况下下完成缩回进行压力试验　Cylinder is to be presusre test at full stroke and fully retracted at yield pressure  / HFT/L-9 底阀旁路测试 Blipper valve bypass test  / HFT/L-10 防护板安装在固定点 保证加工表面不会被油漆污染或运输损坏 Protective plates are to be installed on cylinder valve mounting points to protect the machining surface from paint contamination or damage during transportion |
| 46 | HFT/Cyl- 功能测试 油缸　Function test -Cyl | `MultiSelectField` |  | - | 选项: HFT/L-1A NL提供指令设立压力功能测装备大厅　Hydraulic function testing assembly hall to be setup inline with nominated directive provided by NL / HFT/L-1B 通过压力检车过滤站回流过滤器状况，确保无降压。出超额　需更换。check condition of the return filter in the filter station via pressure indicator to ensure no pressure drop across the filter. Replacement required if pressure drop exceeds nominated allowance in the manual / HFT/L-2A 完成流体检验平缺没批测试立柱取一个式样测试　Complete a fluid inspection and take a sample for examination for each batch of cylinders going through the testing program / HFT/L-2B 便携式清洁检测仪PCM记录测试结果　PCM to be set up for recording of testing results  / HFT/L-3 检查阀或测试量具的装配面　Check fitment of the interfacing valve block or test guage / HFT/L-4 检查油缸商密封无划痕　Check sealing face on the cylinders are from from scratches  / HFT/L-5 检查安全阀安装　Check fitment of safety valves  / HFT/L-6 测试支架油缸之前　测试罐液体替换新液　Before testing PRS the fluid in the testing tank is to be repalced with new storage fluid  / HFT/L-７测试油缸前　油缸进行完整周期伸缩，油缸液体经过滤器清洁　过滤残留　Prior to testing cylinders, thes cylinders are to be extended and retraced in a full cycle with the fluid going through a set of return filter to capture contaminant  / HFT/L-8 油缸在全行程延申 达到屈服极限压力情况下下完成缩回进行压力试验　Cylinder is to be presusre test at full stroke and fully retracted at yield pressure  / HFT/L-9 防护板安装在固定点 保证加工表面不会被油漆污染或运输损坏 Protective plates are to be installed on cylinder valve mounting points to protect the machining surface from paint contamination or damage during transportion |
| 47 | BL 喷砂 Blasting | `MultiSelectField` |  | - | 选项: BL - 1 喷砂是否符合指定范围 blasting is according with accetpable limit  / BL-2 VT 确保表面粗糙度达标 无锈痕 Ensure surface finish is according to the requirement and rust is completely removed  |
| 48 | PT 喷漆 Painting | `MultiSelectField` |  | - | 选项: PT-1 温度湿度检测　Check humidity and temperature comply to procedure / PT-2 涂装前检查表面清洁度粗糙度　Check surface cleaniness and finish　 / PT-3 涂装前检查底漆使用　湿漆厚度检测　Inspect for use of waterborne quick drying expoxy thick paste primer WFT wet film thickness  / PT-４　底漆干漆厚度检测　primer DFT dry film thickness  / PT-5　外漆湿干漆厚度　Top coating thickness wet and dry / PT-6 面漆前确认 底漆干燥时间 prior to top coating ensure under coat is sufficiently dried according to spec / PT-7 NL 人员批准轻微喷漆瑕疵通过 Any minor painting blemishes shall be approved by NL before being accepted  / PT-8 厂验收文件和出口文件 REview factory accetpance doc and excit doc / PT-9 测试记录标志待喷漆完成后贴在已完成测试油缸上 adhere test approval label on cylinders  |
| 49 | 详情 | `TextareaField` |  | - |  |

## 3. 工作记录表 结构 - Job Log Structrual

- **类型**: `process`
- **UUID**: `FORM-41E863203E844DF08581B878520CE1F55MQG`
- **字段数**: 41

| # | 字段名 | 类型 | 必填 | 容器 | 选项/关联 |
|---|---|---|---|---|---|
| 1 | QA/QC号 | `AssociationFormField` |  | - | → ITP - Job Planning Structrual (主字段: QA/QC 序号) |
| 2 | QA/QC号 | `TextField` |  | - |  |
| 3 | ITP 描述 Description | `TextareaField` |  | - |  |
| 4 | 监理 Inspector/Auditor | `SelectField` |  | - |  |
| 5 | 检测时间 Inspection Commence | `DateField` |  | - |  |
| 6 | 公件号 Part # | `TextField` |  | - |  |
| 7 | 组装编号（Assembly ID） | `MultiSelectField` |  | - |  |
| 8 | 组装编号 Assembly ID | `TextField` |  | - |  |
| 9 | Nepean Longwall审查后复审 Review after NL inspection | `MultiSelectField` |  | - | 选项: YES  / No |
| 10 | 是否是焊接过程检查 | `RadioField` |  | - | 选项: 是 / 否 |
| 11 | 车间 Workshop | `SelectField` |  | - |  |
| 12 | 工件 Component | `MultiSelectField` |  | - |  |
| 13 | 检测叙述 Inspection Description | `TextareaField` |  | - |  |
| 14 | 检测叙述 翻译后 | `TextareaField` |  | - |  |
| 15 | 建议 Recommendation | `TextareaField` |  | - |  |
| 16 | 建议 翻译后 | `TextareaField` |  | - |  |
| 17 | 图片1 Image 1 | `ImageField` |  | - |  |
| 18 | 结果 | `RadioField` |  | - | 选项: 合格 Compliance / 返修 repair  / 初期拒收  temp reject |
| 19 | 审批状态 | `RadioField` |  | - | 选项: 进行中 In Progress / 等待改进 Pending CA |
| 20 | 整改结果  Rectification Results | `RadioField` |  | - | 选项: 整改后合格  Compliance after rectification / 最终拒收  Final Reject |
| 21 | 1 | `TextField` |  | - |  |
| 22 | 2 | `TextField` |  | - |  |
| 23 | 3 | `TextField` |  | - |  |
| 24 | 4 | `TextField` |  | - |  |
| 25 | 5 | `TextField` |  | - |  |
| 26 | 6 | `TextField` |  | - |  |
| 27 | 7 | `TextField` |  | - |  |
| 28 | 8 | `TextField` |  | - |  |
| 29 | 9 | `TextField` |  | - |  |
| 30 | 10 | `TextField` |  | - |  |
| 31 | 11 | `TextField` |  | - |  |
| 32 | 12 | `TextField` |  | - |  |
| 33 | 13 | `TextField` |  | - |  |
| 34 | 14 | `TextField` |  | - |  |
| 35 | 15 | `TextField` |  | - |  |
| 36 | 16 | `TextField` |  | - |  |
| 37 | 17 | `TextField` |  | - |  |
| 38 | 18 | `TextField` |  | - |  |
| 39 | 图片1 Image 1 OSS | `ImageField` |  | - |  |
| 40 | 组装编号子表 | `TableField (子表)` |  | - | 子表列:  |
| 41 | 组件编号 | `TextField` |  | 组装编号子表 |  |

## 4. 工作记录表 油缸 - Job Log Cylinder

- **类型**: `process`
- **UUID**: `FORM-5A16C94269B142AB9C5D374A99A4631EHRQ6`
- **字段数**: 37

| # | 字段名 | 类型 | 必填 | 容器 | 选项/关联 |
|---|---|---|---|---|---|
| 1 | QA/QC 号 | `AssociationFormField` |  | - | → ITP - Job Planning Cylinder - 油缸 (主字段: QA/QC 序号) |
| 2 | QA/QC 号 | `TextField` |  | - |  |
| 3 | ITP 描述 Description | `TextareaField` |  | - |  |
| 4 | 监理 Inspector/Auditor | `SelectField` |  | - |  |
| 5 | 检测时间 Inspection Commence | `DateField` |  | - |  |
| 6 | 公件号 Part # | `TextField` |  | - |  |
| 7 | 其他跟踪号 请注明 Other Traceability # | `TextField` |  | - |  |
| 8 | Nepean Longwall审查后复审 Review after NL inspection | `MultiSelectField` |  | - | 选项: YES  / No |
| 9 | 车间 Workshop | `SelectField` |  | - |  |
| 10 | 工件 Component | `MultiSelectField` |  | - |  |
| 11 | 检测叙述 Inspection Description | `TextareaField` |  | - |  |
| 12 | 检测叙述 翻译后 | `TextareaField` |  | - |  |
| 13 | 建议 Recommendation | `TextareaField` |  | - |  |
| 14 | 建议 翻译后 | `TextareaField` |  | - |  |
| 15 | 图片1 Image 1 | `ImageField` |  | - |  |
| 16 | 结果 | `RadioField` |  | - | 选项: 合格 Compliance / 返修 repair  / 初期拒收  reject |
| 17 | 审批状态 | `RadioField` |  | - | 选项: 进行中 In Progress / 等待改进 Pending CA |
| 18 | 整改结果  Rectification Results | `RadioField` |  | - | 选项: 整改后合格  Compliance after rectification / 最终拒收  Final Reject |
| 19 | 1 | `TextField` |  | - |  |
| 20 | 2 | `TextField` |  | - |  |
| 21 | 3 | `TextField` |  | - |  |
| 22 | 4 | `TextField` |  | - |  |
| 23 | 5 | `TextField` |  | - |  |
| 24 | 6 | `TextField` |  | - |  |
| 25 | 7 | `TextField` |  | - |  |
| 26 | 8 | `TextField` |  | - |  |
| 27 | 9 | `TextField` |  | - |  |
| 28 | 10 | `TextField` |  | - |  |
| 29 | 11 | `TextField` |  | - |  |
| 30 | 12 | `TextField` |  | - |  |
| 31 | 13 | `TextField` |  | - |  |
| 32 | 14 | `TextField` |  | - |  |
| 33 | 15 | `TextField` |  | - |  |
| 34 | 16 | `TextField` |  | - |  |
| 35 | 17 | `TextField` |  | - |  |
| 36 | 18 | `TextField` |  | - |  |
| 37 | 图片1（Image1 OSS） | `ImageField` |  | - |  |

## 5. 合并表 结构 Combine Table Structrual

- **类型**: `manage`
- **UUID**: `FORM-2B79431C1A1845079A1C60943D7DE47DDIM1`
- **字段数**: 0

*（无字段）*

## 6. 合并表 油缸 Combined summary Cylinder

- **类型**: `view`
- **UUID**: `FORM-21174B2F8599454394C9C79347F3D0EDBI0J`
- **字段数**: 0

*（无字段）*

## 7. 项目监理

- **类型**: `receipt`
- **UUID**: `FORM-3601FB0E82F94F97B29B742F9239F752LEZ7`
- **字段数**: 3

| # | 字段名 | 类型 | 必填 | 容器 | 选项/关联 |
|---|---|---|---|---|---|
| 1 | 监理ID | `TextField` |  | - |  |
| 2 | 姓名 | `TextField` |  | - |  |
| 3 | 姓名缩写 | `TextField` |  | - |  |

## 8. 车间

- **类型**: `receipt`
- **UUID**: `FORM-6E7C58E7A3924421B5065EC883CE0940JVCF`
- **字段数**: 3

| # | 字段名 | 类型 | 必填 | 容器 | 选项/关联 |
|---|---|---|---|---|---|
| 1 | 车间ID | `TextField` |  | - |  |
| 2 | 车间编号 | `NumberField` |  | - |  |
| 3 | 车间名称 | `TextField` |  | - |  |

## 9. 组件

- **类型**: `receipt`
- **UUID**: `FORM-9056B2F724B840189AEDAA7E5C627CBEN46T`
- **字段数**: 3

| # | 字段名 | 类型 | 必填 | 容器 | 选项/关联 |
|---|---|---|---|---|---|
| 1 | 组件ID | `TextField` |  | - |  |
| 2 | 组件编号 | `NumberField` |  | - |  |
| 3 | 组件名称 | `TextField` |  | - |  |

## 10. 车间组件联动

- **类型**: `receipt`
- **UUID**: `FORM-F74EA2FB898D49E7A433DA8217FC7B2CX69C`
- **字段数**: 2

| # | 字段名 | 类型 | 必填 | 容器 | 选项/关联 |
|---|---|---|---|---|---|
| 1 | 车间 | `SelectField` |  | - |  |
| 2 | 关联组件 | `MultiSelectField` |  | - |  |

## 11. 结构明细表纵列

- **类型**: `receipt`
- **UUID**: `FORM-5E7DCFD1A7714653AB83C006D921ECCFV4BV`
- **字段数**: 14

| # | 字段名 | 类型 | 必填 | 容器 | 选项/关联 |
|---|---|---|---|---|---|
| 1 | QA/QC号 | `TextField` |  | - |  |
| 2 | 公件号 Part # | `TextField` |  | - |  |
| 3 | ITP 描述 Description | `TextareaField` |  | - |  |
| 4 | 检测时间 Inspection Commence | `DateField` |  | - |  |
| 5 | 组装编号（Assembly ID） | `RadioField` |  | - |  |
| 6 | 车间 Workshop | `SelectField` |  | - |  |
| 7 | 检测叙述 Inspection Description | `TextareaField` |  | - |  |
| 8 | 检测叙述 翻译后 | `TextareaField` |  | - |  |
| 9 | 建议 翻译后 | `TextareaField` |  | - |  |
| 10 | 工件 Component | `MultiSelectField` |  | - |  |
| 11 | 结果 | `RadioField` |  | - | 选项: 合格 Compliance / 返修 repair  / 初期拒收  temp reject |
| 12 | 图片1 Image 1 OSS | `ImageField` |  | - |  |
| 13 | 图片1 Image 1 | `ImageField` |  | - |  |
| 14 | 源表单formInstId | `TextField` |  | - |  |

---
# 二、公开访问页面

## 1. Job Log Structrual

- **类型**: `display`
- **UUID**: `FORM-EC96C84FA2544A78931664A8D8722FDED9JY`
- **字段数**: 5

| # | 字段名 | 类型 | 必填 | 容器 | 选项/关联 |
|---|---|---|---|---|---|
| 1 | Assembly ID | `TextField` |  | - |  |
| 2 | Component | `SelectField` |  | - |  |
| 3 | Workshop | `SelectField` |  | - |  |
| 4 | Results | `SelectField` |  | - | 选项: Compliance / Repair / Initial Rejection |
| 5 | QA/QC | `SelectField` |  | - |  |

## 2. Job Log Cylinder

- **类型**: `display`
- **UUID**: `FORM-64EFCF8BF23D4D26823DE6BB2421B00E5DKH`
- **字段数**: 5

| # | 字段名 | 类型 | 必填 | 容器 | 选项/关联 |
|---|---|---|---|---|---|
| 1 | Assembly ID | `TextField` |  | - |  |
| 2 | Component | `SelectField` |  | - |  |
| 3 | Workshop | `SelectField` |  | - |  |
| 4 | Results | `SelectField` |  | - | 选项: Compliance / Repair / Initial Rejection |
| 5 | QA/QC | `SelectField` |  | - |  |
