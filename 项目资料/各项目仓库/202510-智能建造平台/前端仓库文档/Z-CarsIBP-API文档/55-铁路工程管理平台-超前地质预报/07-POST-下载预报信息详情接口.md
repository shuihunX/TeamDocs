# 下载预报信息详情接口

**接口地址**：`/znjz/ibp-service/api/geological/forecasting/getForecastInformationInfo`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：下载预报信息详情接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sitecode | 工点ID | body | true | string | string |
| startdate | 开始时间,yyyy-MM-dd格式 | body | true | string | string |
| enddate | 结束时间,yyyy-MM-dd格式 | body | true | string | string |
| method | 方法类型,0:其他1:地震波反射2:水平声波剖面3:陆地声呐4:电磁波反射5:高分辨直流电6:瞬变电磁7:掌子面素描8:洞身素描12:地表补充地质调查13:超前水平钻14:加深炮孔 | body | true | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListForecastInformationVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ForecastInformationVo |
| └─ ybId | 预报段id | integer(int64) | integer(int64) |
| └─ dkname | 里程冠号 | string | string |
| └─ monitordate | 预报日期 | string | string |
| └─ createdate | 上传日期 | string | string |
| └─ monitorname | 复核人 | string | string |
| └─ monitorno | 复核人身份证 | string | string |
| └─ risklevel | 地质风险级别 | string | string |
| └─ solution | 实际采取措施 | string | string |
| └─ supervisorname | 现场监理工程师 | string | string |
| └─ supervisorno | 监理工程师身份证 | string | string |
| └─ method | 预报方法 | integer(int32) | integer(int32) |
| └─ dkilo | 掌子面里程值 | number(double) | number(double) |
| └─ length | 预报长度 | integer(int64) | integer(int64) |
| └─ monitorid | 预报人id | integer(int32) | integer(int32) |
| └─ monitoraccount | 预报人账号 | string | string |
| └─ flag | 使用标识(0在用) | integer(int32) | integer(int32) |
| └─ updatedate | 更新时间 | string | string |
| └─ code | 预报段编码 | string | string |
| └─ testname | 现场检测人 | string | string |
| └─ testno | 现场检测人身份证 | string | string |
| └─ conclusionyb | 预报结论 | string | string |
| └─ suggestion | 后续建议 | string | string |
| └─ dzsm_kwkd | 开挖宽度 | number(double) | number(double) |
| └─ dzsm_kwgd | 开挖高度 | number(double) | number(double) |
| └─ dzsm_kwmj | 开挖面积 | number(double) | number(double) |
| └─ dzsm_kwfs | 开挖方式 | number(double) | number(double) |
| └─ dzsm_zzmbw | 素描部位编号 | number(double) | number(double) |
| └─ dzsm_zzmzt | 掌子面状态 | number(double) | number(double) |
| └─ rock_soil_type | 岩土特征类别 | integer(int32) | integer(int32) |
| └─ basic_wylevel | 围岩基本分级 | integer(int32) | integer(int32) |
| └─ ssl | 渗水量 | integer(int32) | integer(int32) |
| └─ dxspd | 地下水评定 | integer(int32) | integer(int32) |
| └─ ms | 埋深H | integer(int32) | integer(int32) |
| └─ pgjz | 评估基准 | integer(int32) | integer(int32) |
| └─ dzgzyl | 地质构造应力状态 | string | string |
| └─ csdylqt | 初始地应力状态其他描述 | string | string |
| └─ csdylpd | 初始地应力评定 | integer(int32) | integer(int32) |
| └─ fix_wylevel | 修正后围岩级别 | integer(int32) | integer(int32) |
| └─ dzsm_zzmms | 掌子面简要描述 | string | string |
| └─ zzmsmpic | 掌子面素描流水号 | string | string |
| └─ images | 作业现场图流水号序列 | string | string |
| └─ remark | 备注 | string | string |
| └─ addition | 附件 | string | string |
| └─ originalfile | 原始文件流水号序列 | string | string |
| └─ cxinfo | 电磁波反射 | array | CxInfoVo |
| │ └─ csnum | 测线数量 | integer(int32) | integer(int32) |
| │ └─ pic | 测线布置示意图 | string | string |
| └─ sbinfo | 设备信息 | array | SbInfoVo |
| │ └─ name | 设备型号 | string | string |
| │ └─ gzpl | 天线工作频率 | integer(int64) | integer(int64) |
| └─ resultinfo | 成果数据信息 | array | ResultInfoVo |
| │ └─ cxxh | 测线布置信息表-测线序号 | integer(int32) | integer(int32) |
| │ └─ qdzbx | 测线布置信息表-起点X像素 | integer(int64) | integer(int64) |
| │ └─ qdzby | 测线布置信息表-起点Y像素 | integer(int64) | integer(int64) |
| │ └─ zdzbx | 测线布置信息表-终点X像素 | integer(int64) | integer(int64) |
| │ └─ zdzby | 测线布置信息表-终点Y像素 | integer(int64) | integer(int64) |
| │ └─ kwwz | 炮孔布置 | integer(int32) | integer(int32) |
| │ └─ leftkilo | 接收孔信息-左里程 | number(double) | number(double) |
| │ └─ rightkilo | 接收孔信息-右里程 | number(double) | number(double) |
| │ └─ leftjgdczjl | 接收孔信息-左距拱顶垂直距离 | number(double) | number(double) |
| │ └─ rightjgdczjl | 接收孔信息-右距拱顶垂直距离 | number(double) | number(double) |
| │ └─ leftzxjl | 接收孔信息-左距中线距离 | number(double) | number(double) |
| │ └─ rightzxjl | 接收孔信息-右距中线距离 | number(double) | number(double) |
| │ └─ leftjdmgd | 接收孔信息-左距地面高度 | number(double) | number(double) |
| │ └─ rightjdmgd | 接收孔信息-右距地面高度 | number(double) | number(double) |
| │ └─ leftks | 接收孔信息-左孔深 | number(double) | number(double) |
| │ └─ rightks | 接收孔信息-右孔深 | number(double) | number(double) |
| │ └─ leftqj | 接收孔信息-左倾角 | number(double) | number(double) |
| │ └─ rightqj | 接收孔信息-右倾角 | number(double) | number(double) |
| │ └─ pddata | 接收孔信息-炮点参数 | array | PddataVo |
| │ │ └─ pdjl | 炮点参数-距离 | number(double) | number(double) |
| │ │ └─ pdsd | 炮点参数-深度 | number(double) | number(double) |
| │ │ └─ height | 炮点参数-高度 | number(double) | number(double) |
| │ │ └─ qj | 炮点参数-倾角 | number(double) | number(double) |
| │ │ └─ fwj | 炮点参数-方位角 | number(double) | number(double) |
| │ │ └─ yl | 炮点参数-药量 | integer(int64) | integer(int64) |
| │ └─ bxdata | 围岩岩体物理学参数表（原波速分布数据表） | array | BxdataVo |
| │ │ └─ jbxh | 围岩岩体物理学参数表（原波速分布数据表）-检波器序号 | string | string |
| │ │ └─ sdlcz | 围岩岩体物理学参数表（原波速分布数据表）-断面里程值 | number(double) | number(double) |
| │ │ └─ bx |  | integer(int32) | integer(int32) |
| │ │ └─ bs |  | integer(int64) | integer(int64) |
| │ │ └─ vps |  | number(double) | number(double) |
| │ │ └─ bsb |  | number(double) | number(double) |
| │ │ └─ md |  | number(double) | number(double) |
| │ │ └─ jbq |  | string | string |
| │ └─ djxh | 高分辨直流电-电极距掌子面距离表-电极序号 | string | string |
| │ └─ type | 高分辨直流电-电极距掌子面距离表-类型 1:供电电极；0：测量电极 | integer(int32) | integer(int32) |
| │ └─ jzzmjl | 高分辨直流电-电极距掌子面距离表-距掌子面距离 单位:m | number(double) | number(double) |
| └─ fdinfo | 预报结果分段信息数据项 | array | FdInfoVo |
| │ └─ dkname | 里程冠号 | string | string |
| │ └─ sdkilo | 开始里程值 | number(double) | number(double) |
| │ └─ edkilo | 结束里程值 | number(double) | number(double) |
| │ └─ time | 产生时间 | string(date-time) | string(date-time) |
| │ └─ risklevel | 风险类别 | string | string |
| │ └─ grade | 地质级别 1:红色；2:黄色；0:绿色 | string | string |
| │ └─ wylevel | 围岩等级 | string | string |
| │ └─ jlresult | 探测结论 | string | string |
| │ └─ userflag | 是否删除 | integer(int32) | integer(int32) |
| └─ resultpic | 成果图表 | array | ResultPicVo |
| │ └─ cxname | 测线名称 | string | string |
| │ └─ pic1 | 波形图序列 | string | string |
| │ └─ pic2 | 波形彩图序列 | string | string |
| │ └─ pic3 | X云图 | string | string |
| │ └─ pic4 | Y云图 | string | string |
| │ └─ pic5 | Z云图 | string | string |
| │ └─ pic6 | 2D成果图 | string | string |
| └─ rock_soil_info | 岩体数据集合 | array | RockSoilInfoVo |
| │ └─ ytlx | 岩体类型（名称） | string | string |
| │ └─ njl | 黏聚力（单位：MPa） | string | string |
| │ └─ dzbhkyqd | 单轴饱和抗压强度（单位：MPa） | string | string |
| │ └─ dhzqdjx | 点荷载强度极限（单位：MPa） | string | string |
| │ └─ trzd | 天然重度（单位：kN/m³） | string | string |
| │ └─ yxzbqt | 岩性指标其他（文字描述） | string | string |
| │ └─ yxzbpd | 岩性指标评定（1:极硬岩；2:硬岩；3:较软岩；4:软岩；5:极软岩） | integer(int32) | integer(int32) |
| │ └─ dzgzyxcd | 地质构造影响程度（1:轻微；2:较重；3:严重；4:极严重） | integer(int32) | integer(int32) |
| │ └─ jgmzs | 结构面组数 | integer(int32) | integer(int32) |
| │ └─ pjjg | 平均间距（单位：m） | integer(int32) | integer(int32) |
| │ └─ zyjgmcz | 主要结构面产状（XX°∠XX°格式） | string | string |
| │ └─ qtjgmcz | 其他结构面产状 | integer(int32) | integer(int32) |
| │ └─ ysx | 延伸性（1:极差；2:差；3:中等；4:好；5:极好） | string | string |
| │ └─ ccd | 粗糙度（1:明显台阶状；2:粗糙波纹状；3:平正光滑有擦痕；4:平整光滑） | string | string |
| │ └─ zkd | 张开度（单位：mm） | string | string |
| │ └─ tchjz | 填充和胶结（文字描述） | string | string |
| │ └─ fxcd | 风化程度（1:未风化；2:微风化；3:弱风化；4:强风化；5:全风化） | number(double) | number(double) |
| │ └─ ytwzsm | 岩体完整说明（文字描述） | number(double) | number(double) |
| │ └─ ytwzztpd | 岩体完整状态评定（1:完整；2:较完整；3:较破碎；4:破碎；5:极破碎） | number(double) | number(double) |
| └─ gcxtinfo | 高分辨直流电-布置信息 | array | GcxtinfoVo |
| │ └─ addition | 高分辨直流电-供电电极数量 | string | string |
| │ └─ originalfile | 高分辨直流电-测量电极测点数量 | string | string |
| └─ pkinfo | 加深炮孔-炮孔详细信息 | array | PkinfoVo |
| │ └─ zkwz |  | string | string |
| │ └─ wcj |  | number(double) | number(double) |
| │ └─ zkcd |  | number(double) | number(double) |
| │ └─ dzqkjs |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "ybId": 0, // 预报段id
      "dkname": "", // 里程冠号
      "monitordate": "", // 预报日期
      "createdate": "", // 上传日期
      "monitorname": "", // 复核人
      "monitorno": "", // 复核人身份证
      "risklevel": "", // 地质风险级别
      "solution": "", // 实际采取措施
      "supervisorname": "", // 现场监理工程师
      "supervisorno": "", // 监理工程师身份证
      "method": 0, // 预报方法
      "dkilo": 0, // 掌子面里程值
      "length": 0, // 预报长度
      "monitorid": 0, // 预报人id
      "monitoraccount": "", // 预报人账号
      "flag": 0, // 使用标识(0在用)
      "updatedate": "", // 更新时间
      "code": "", // 预报段编码
      "testname": "", // 现场检测人
      "testno": "", // 现场检测人身份证
      "conclusionyb": "", // 预报结论
      "suggestion": "", // 后续建议
      "dzsm_kwkd": 0, // 开挖宽度
      "dzsm_kwgd": 0, // 开挖高度
      "dzsm_kwmj": 0, // 开挖面积
      "dzsm_kwfs": 0, // 开挖方式
      "dzsm_zzmbw": 0, // 素描部位编号
      "dzsm_zzmzt": 0, // 掌子面状态
      "rock_soil_type": 0, // 岩土特征类别
      "basic_wylevel": 0, // 围岩基本分级
      "ssl": 0, // 渗水量
      "dxspd": 0, // 地下水评定
      "ms": 0, // 埋深H
      "pgjz": 0, // 评估基准
      "dzgzyl": "", // 地质构造应力状态
      "csdylqt": "", // 初始地应力状态其他描述
      "csdylpd": 0, // 初始地应力评定
      "fix_wylevel": 0, // 修正后围岩级别
      "dzsm_zzmms": "", // 掌子面简要描述
      "zzmsmpic": "", // 掌子面素描流水号
      "images": "", // 作业现场图流水号序列
      "remark": "", // 备注
      "addition": "", // 附件
      "originalfile": "", // 原始文件流水号序列
      "cxinfo": [ // 电磁波反射
        {
          "csnum": 0, // 测线数量
          "pic": "" // 测线布置示意图
        }
      ],
      "sbinfo": [ // 设备信息
        {
          "name": "", // 设备型号
          "gzpl": 0 // 天线工作频率
        }
      ],
      "resultinfo": [ // 成果数据信息
        {
          "cxxh": 0, // 测线布置信息表-测线序号
          "qdzbx": 0, // 测线布置信息表-起点X像素
          "qdzby": 0, // 测线布置信息表-起点Y像素
          "zdzbx": 0, // 测线布置信息表-终点X像素
          "zdzby": 0, // 测线布置信息表-终点Y像素
          "kwwz": 0, // 炮孔布置
          "leftkilo": 0, // 接收孔信息-左里程
          "rightkilo": 0, // 接收孔信息-右里程
          "leftjgdczjl": 0, // 接收孔信息-左距拱顶垂直距离
          "rightjgdczjl": 0, // 接收孔信息-右距拱顶垂直距离
          "leftzxjl": 0, // 接收孔信息-左距中线距离
          "rightzxjl": 0, // 接收孔信息-右距中线距离
          "leftjdmgd": 0, // 接收孔信息-左距地面高度
          "rightjdmgd": 0, // 接收孔信息-右距地面高度
          "leftks": 0, // 接收孔信息-左孔深
          "rightks": 0, // 接收孔信息-右孔深
          "leftqj": 0, // 接收孔信息-左倾角
          "rightqj": 0, // 接收孔信息-右倾角
          "pddata": [ // 接收孔信息-炮点参数
            {
              "pdjl": 0, // 炮点参数-距离
              "pdsd": 0, // 炮点参数-深度
              "height": 0, // 炮点参数-高度
              "qj": 0, // 炮点参数-倾角
              "fwj": 0, // 炮点参数-方位角
              "yl": 0 // 炮点参数-药量
            }
          ],
          "bxdata": [ // 围岩岩体物理学参数表（原波速分布数据表）
            {
              "jbxh": "", // 围岩岩体物理学参数表（原波速分布数据表）-检波器序号
              "sdlcz": 0, // 围岩岩体物理学参数表（原波速分布数据表）-断面里程值
              "bx": 0,
              "bs": 0,
              "vps": 0,
              "bsb": 0,
              "md": 0,
              "jbq": ""
            }
          ],
          "djxh": "", // 高分辨直流电-电极距掌子面距离表-电极序号
          "type": 0, // 高分辨直流电-电极距掌子面距离表-类型 1:供电电极；0：测量电极
          "jzzmjl": 0 // 高分辨直流电-电极距掌子面距离表-距掌子面距离 单位:m
        }
      ],
      "fdinfo": [ // 预报结果分段信息数据项
        {
          "dkname": "", // 里程冠号
          "sdkilo": 0, // 开始里程值
          "edkilo": 0, // 结束里程值
          "time": "", // 产生时间
          "risklevel": "", // 风险类别
          "grade": "", // 地质级别 1:红色；2:黄色；0:绿色
          "wylevel": "", // 围岩等级
          "jlresult": "", // 探测结论
          "userflag": 0 // 是否删除
        }
      ],
      "resultpic": [ // 成果图表
        {
          "cxname": "", // 测线名称
          "pic1": "", // 波形图序列
          "pic2": "", // 波形彩图序列
          "pic3": "", // X云图
          "pic4": "", // Y云图
          "pic5": "", // Z云图
          "pic6": "" // 2D成果图
        }
      ],
      "rock_soil_info": [ // 岩体数据集合
        {
          "ytlx": "", // 岩体类型（名称）
          "njl": "", // 黏聚力（单位：MPa）
          "dzbhkyqd": "", // 单轴饱和抗压强度（单位：MPa）
          "dhzqdjx": "", // 点荷载强度极限（单位：MPa）
          "trzd": "", // 天然重度（单位：kN/m³）
          "yxzbqt": "", // 岩性指标其他（文字描述）
          "yxzbpd": 0, // 岩性指标评定（1:极硬岩；2:硬岩；3:较软岩；4:软岩；5:极软岩）
          "dzgzyxcd": 0, // 地质构造影响程度（1:轻微；2:较重；3:严重；4:极严重）
          "jgmzs": 0, // 结构面组数
          "pjjg": 0, // 平均间距（单位：m）
          "zyjgmcz": "", // 主要结构面产状（XX°∠XX°格式）
          "qtjgmcz": 0, // 其他结构面产状
          "ysx": "", // 延伸性（1:极差；2:差；3:中等；4:好；5:极好）
          "ccd": "", // 粗糙度（1:明显台阶状；2:粗糙波纹状；3:平正光滑有擦痕；4:平整光滑）
          "zkd": "", // 张开度（单位：mm）
          "tchjz": "", // 填充和胶结（文字描述）
          "fxcd": 0, // 风化程度（1:未风化；2:微风化；3:弱风化；4:强风化；5:全风化）
          "ytwzsm": 0, // 岩体完整说明（文字描述）
          "ytwzztpd": 0 // 岩体完整状态评定（1:完整；2:较完整；3:较破碎；4:破碎；5:极破碎）
        }
      ],
      "gcxtinfo": [ // 高分辨直流电-布置信息
        {
          "addition": "", // 高分辨直流电-供电电极数量
          "originalfile": "" // 高分辨直流电-测量电极测点数量
        }
      ],
      "pkinfo": [ // 加深炮孔-炮孔详细信息
        {
          "zkwz": "",
          "wcj": 0,
          "zkcd": 0,
          "dzqkjs": ""
        }
      ]
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-超前地质预报>)
