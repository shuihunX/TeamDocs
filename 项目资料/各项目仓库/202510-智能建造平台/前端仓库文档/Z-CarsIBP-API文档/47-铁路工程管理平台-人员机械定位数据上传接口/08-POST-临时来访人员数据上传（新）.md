# 临时来访人员数据上传（新）

**接口地址**：`/znjz/ibp-service/api/machine/new/temPersonUpload`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：新接口规范，根据 siteCode 查 Site 回填 projectId/sectionId 后转发至 sbgl-service，数据保存至T_Z1_PERSON_INFO（visitorFlag=2）

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteCode | 工点编码 | body | true | string | string |
| projectId | 项目ID（由 CARSibp 根据 siteCode 查 Site 回填） | body | false | string | string |
| sectionId | 标段ID（由 CARSibp 根据 siteCode 查 Site 回填） | body | false | string | string |
| temPersonId | 临时人员ID，工点编码+LS+日期（yyyyMMdd）+3位随机数字，由终端生成 | body | true | string | string |
| temName | 访客姓名 | body | true | string | string |
| temIdCard | 身份证号，数据需加密上传，加密方式：sm4 | body | false | string | string |
| temPhone | 手机号，数据需加密上传，加密方式：sm4 | body | false | string | string |
| facebin | 人脸图片，图片转换为base64格式；并采用SM4方式对转换后的base64进行加密 | body | false | string | string |
| visitUnit | 来访单位 | body | false | string | string |
| visitPurpose | 来访目的 | body | false | string | string |
| registerTime | 登记时间，格式：yyyy-MM-dd HH:mm:ss | body | true | string | string |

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

[返回目录](<../目录.md#tag-铁路工程管理平台-人员机械定位数据上传接口>)
