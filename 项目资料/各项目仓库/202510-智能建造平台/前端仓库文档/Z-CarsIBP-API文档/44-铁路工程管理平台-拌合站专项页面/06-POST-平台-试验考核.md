# 平台-试验考核

**接口地址**：`/znjz/ibp-service/api/mixPecial/experimentalStats`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-试验考核

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultMixExperimentalSpecialVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 试验考核专项页面VO | MixExperimentalSpecialVO | MixExperimentalSpecialVO |
| └─ experimentalNum | 试验总次数 | integer(int32) | integer(int32) |
| └─ parallelNum | 平行次数 | integer(int32) | integer(int32) |
| └─ witnessNum | 见证次数 | integer(int32) | integer(int32) |
| └─ experimentalDetailsVOList |  | array | MixExperimentalDetailsVO |
| │ └─ id | 主键ID | string | string |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ sectionIdStr | 拌和站标段ID | string | string |
| │ └─ experimentalTypeId | 试验类型ID | string | string |
| │ └─ experimentalType | 试验类型 | string | string |
| │ └─ experimentalName | 试验名称 | string | string |
| │ └─ experimentalNum | 试验总次数 | integer(int32) | integer(int32) |
| │ └─ type | 试验类型(1-平行,2-见证) | integer(int32) | integer(int32) |
| │ └─ testNum | 平行/见证次数 | integer(int32) | integer(int32) |
| │ └─ testRatio | 平行/见证比率 | number(double) | number(double) |
| │ └─ standardWitnessRate | 标准平行/见证率 | number(double) | number(double) |
| │ └─ isSatisfied | 是否满足 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 试验考核专项页面VO
    "experimentalNum": 0, // 试验总次数
    "parallelNum": 0, // 平行次数
    "witnessNum": 0, // 见证次数
    "experimentalDetailsVOList": [
      {
        "id": "", // 主键ID
        "sectionId": 0, // 标段ID
        "projectId": 0, // 项目ID
        "sectionName": "", // 标段名称
        "sectionIdStr": "", // 拌和站标段ID
        "experimentalTypeId": "", // 试验类型ID
        "experimentalType": "", // 试验类型
        "experimentalName": "", // 试验名称
        "experimentalNum": 0, // 试验总次数
        "type": 0, // 试验类型(1-平行,2-见证)
        "testNum": 0, // 平行/见证次数
        "testRatio": 0, // 平行/见证比率
        "standardWitnessRate": 0, // 标准平行/见证率
        "isSatisfied": 0 // 是否满足
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站专项页面>)
