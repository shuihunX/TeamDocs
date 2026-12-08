# 钢构厂基本信息上传

**接口地址**：`/znjz/ibp-service/api/ssf/factoryInfoUpload`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：钢构厂基本信息上传

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| factoryCode | 钢构厂编码 | body | true | string | string |
| factoryName | 钢构厂名称 | body | true | string | string |
| factoryAddress | 钢构厂地址 | body | false | string | string |
| mainMileagePrefix | 所在正线里程冠号 | body | false | string | string |
| mainMileageValue | 所在正线里程值 | body | false | integer(int32) | integer(int32) |
| dailyCapacity | 日生产能力(吨) | body | false | number(double) | number(double) |
| totalDesignQuantity | 总设计量(吨) | body | false | number(double) | number(double) |
| factoryLeaderName | 负责人姓名 | body | false | string | string |
| factoryLeaderPhone | 负责人手机号 | body | false | string | string |
| chiefEngineerName | 总工姓名 | body | false | string | string |
| chiefEngineerPhone | 总工手机号 | body | false | string | string |
| testLeaderName | 试验负责人姓名 | body | false | string | string |
| testLeaderPhone | 试验负责人手机号 | body | false | string | string |
| factoryDescription | 钢构厂简介 | body | false | string | string |
| factoryLayoutImage | 平面布置图 | body | false | string | string |
| factorySceneImage | 实景图 | body | false | string | string |
| uploadTime | 上传时间 | body | false | string(date-time) | string(date-time) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultBoolean |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": false
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂明细数据上传>)
