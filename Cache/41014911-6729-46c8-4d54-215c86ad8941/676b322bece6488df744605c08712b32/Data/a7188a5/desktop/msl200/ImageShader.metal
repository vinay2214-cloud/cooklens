#pragma clang diagnostic ignored "-Wmissing-prototypes"
#include <metal_stdlib>
#include <simd/simd.h>
using namespace metal;
namespace SNAP_VS {
int sc_GetStereoViewIndex()
{
return 0;
}
}
#ifndef sc_TextureRenderingLayout_Regular
#define sc_TextureRenderingLayout_Regular 0
#define sc_TextureRenderingLayout_StereoInstancedClipped 1
#define sc_TextureRenderingLayout_StereoMultiview 2
#endif
constant bool ENABLE_BASE_TEX [[function_constant(0)]];
constant bool ENABLE_BASE_TEX_tmp = is_function_constant_defined(ENABLE_BASE_TEX) ? ENABLE_BASE_TEX : false;
constant bool ENABLE_OPACITY_TEX [[function_constant(1)]];
constant bool ENABLE_OPACITY_TEX_tmp = is_function_constant_defined(ENABLE_OPACITY_TEX) ? ENABLE_OPACITY_TEX : false;
constant bool ENABLE_STIPPLE_PATTERN_TEST [[function_constant(2)]];
constant bool ENABLE_STIPPLE_PATTERN_TEST_tmp = is_function_constant_defined(ENABLE_STIPPLE_PATTERN_TEST) ? ENABLE_STIPPLE_PATTERN_TEST : false;
constant bool SC_USE_CLAMP_TO_BORDER_baseTex [[function_constant(3)]];
constant bool SC_USE_CLAMP_TO_BORDER_baseTex_tmp = is_function_constant_defined(SC_USE_CLAMP_TO_BORDER_baseTex) ? SC_USE_CLAMP_TO_BORDER_baseTex : false;
constant bool SC_USE_CLAMP_TO_BORDER_intensityTexture [[function_constant(4)]];
constant bool SC_USE_CLAMP_TO_BORDER_intensityTexture_tmp = is_function_constant_defined(SC_USE_CLAMP_TO_BORDER_intensityTexture) ? SC_USE_CLAMP_TO_BORDER_intensityTexture : false;
constant bool SC_USE_CLAMP_TO_BORDER_opacityTex [[function_constant(5)]];
constant bool SC_USE_CLAMP_TO_BORDER_opacityTex_tmp = is_function_constant_defined(SC_USE_CLAMP_TO_BORDER_opacityTex) ? SC_USE_CLAMP_TO_BORDER_opacityTex : false;
constant bool SC_USE_UV_MIN_MAX_baseTex [[function_constant(6)]];
constant bool SC_USE_UV_MIN_MAX_baseTex_tmp = is_function_constant_defined(SC_USE_UV_MIN_MAX_baseTex) ? SC_USE_UV_MIN_MAX_baseTex : false;
constant bool SC_USE_UV_MIN_MAX_intensityTexture [[function_constant(7)]];
constant bool SC_USE_UV_MIN_MAX_intensityTexture_tmp = is_function_constant_defined(SC_USE_UV_MIN_MAX_intensityTexture) ? SC_USE_UV_MIN_MAX_intensityTexture : false;
constant bool SC_USE_UV_MIN_MAX_opacityTex [[function_constant(8)]];
constant bool SC_USE_UV_MIN_MAX_opacityTex_tmp = is_function_constant_defined(SC_USE_UV_MIN_MAX_opacityTex) ? SC_USE_UV_MIN_MAX_opacityTex : false;
constant bool SC_USE_UV_TRANSFORM_baseTex [[function_constant(9)]];
constant bool SC_USE_UV_TRANSFORM_baseTex_tmp = is_function_constant_defined(SC_USE_UV_TRANSFORM_baseTex) ? SC_USE_UV_TRANSFORM_baseTex : false;
constant bool SC_USE_UV_TRANSFORM_intensityTexture [[function_constant(10)]];
constant bool SC_USE_UV_TRANSFORM_intensityTexture_tmp = is_function_constant_defined(SC_USE_UV_TRANSFORM_intensityTexture) ? SC_USE_UV_TRANSFORM_intensityTexture : false;
constant bool SC_USE_UV_TRANSFORM_opacityTex [[function_constant(11)]];
constant bool SC_USE_UV_TRANSFORM_opacityTex_tmp = is_function_constant_defined(SC_USE_UV_TRANSFORM_opacityTex) ? SC_USE_UV_TRANSFORM_opacityTex : false;
constant bool Tweak_N11 [[function_constant(12)]];
constant bool Tweak_N11_tmp = is_function_constant_defined(Tweak_N11) ? Tweak_N11 : false;
constant bool Tweak_N67 [[function_constant(13)]];
constant bool Tweak_N67_tmp = is_function_constant_defined(Tweak_N67) ? Tweak_N67 : false;
constant bool baseTexHasSwappedViews [[function_constant(14)]];
constant bool baseTexHasSwappedViews_tmp = is_function_constant_defined(baseTexHasSwappedViews) ? baseTexHasSwappedViews : false;
constant bool intensityTextureHasSwappedViews [[function_constant(15)]];
constant bool intensityTextureHasSwappedViews_tmp = is_function_constant_defined(intensityTextureHasSwappedViews) ? intensityTextureHasSwappedViews : false;
constant bool opacityTexHasSwappedViews [[function_constant(16)]];
constant bool opacityTexHasSwappedViews_tmp = is_function_constant_defined(opacityTexHasSwappedViews) ? opacityTexHasSwappedViews : false;
constant bool sc_BlendMode_Custom [[function_constant(17)]];
constant bool sc_BlendMode_Custom_tmp = is_function_constant_defined(sc_BlendMode_Custom) ? sc_BlendMode_Custom : false;
constant bool sc_DepthOnly [[function_constant(18)]];
constant bool sc_DepthOnly_tmp = is_function_constant_defined(sc_DepthOnly) ? sc_DepthOnly : false;
constant bool sc_FramebufferFetch [[function_constant(19)]];
constant bool sc_FramebufferFetch_tmp = is_function_constant_defined(sc_FramebufferFetch) ? sc_FramebufferFetch : false;
constant bool sc_MotionVectorsPass [[function_constant(20)]];
constant bool sc_MotionVectorsPass_tmp = is_function_constant_defined(sc_MotionVectorsPass) ? sc_MotionVectorsPass : false;
constant bool sc_OutputBounds [[function_constant(21)]];
constant bool sc_OutputBounds_tmp = is_function_constant_defined(sc_OutputBounds) ? sc_OutputBounds : false;
constant bool sc_ProjectiveShadowsCaster [[function_constant(22)]];
constant bool sc_ProjectiveShadowsCaster_tmp = is_function_constant_defined(sc_ProjectiveShadowsCaster) ? sc_ProjectiveShadowsCaster : false;
constant bool sc_RayTracingCasterForceOpaque [[function_constant(23)]];
constant bool sc_RayTracingCasterForceOpaque_tmp = is_function_constant_defined(sc_RayTracingCasterForceOpaque) ? sc_RayTracingCasterForceOpaque : false;
constant bool sc_RenderAlphaToColor [[function_constant(24)]];
constant bool sc_RenderAlphaToColor_tmp = is_function_constant_defined(sc_RenderAlphaToColor) ? sc_RenderAlphaToColor : false;
constant bool sc_ScreenTextureHasSwappedViews [[function_constant(25)]];
constant bool sc_ScreenTextureHasSwappedViews_tmp = is_function_constant_defined(sc_ScreenTextureHasSwappedViews) ? sc_ScreenTextureHasSwappedViews : false;
constant bool sc_TAAEnabled [[function_constant(26)]];
constant bool sc_TAAEnabled_tmp = is_function_constant_defined(sc_TAAEnabled) ? sc_TAAEnabled : false;
constant bool sc_VertexBlendingUseNormals [[function_constant(27)]];
constant bool sc_VertexBlendingUseNormals_tmp = is_function_constant_defined(sc_VertexBlendingUseNormals) ? sc_VertexBlendingUseNormals : false;
constant bool sc_VertexBlending [[function_constant(28)]];
constant bool sc_VertexBlending_tmp = is_function_constant_defined(sc_VertexBlending) ? sc_VertexBlending : false;
constant bool sc_Voxelization [[function_constant(29)]];
constant bool sc_Voxelization_tmp = is_function_constant_defined(sc_Voxelization) ? sc_Voxelization : false;
constant bool uv2EnableAnimation [[function_constant(30)]];
constant bool uv2EnableAnimation_tmp = is_function_constant_defined(uv2EnableAnimation) ? uv2EnableAnimation : false;
constant bool uv3EnableAnimation [[function_constant(31)]];
constant bool uv3EnableAnimation_tmp = is_function_constant_defined(uv3EnableAnimation) ? uv3EnableAnimation : false;
constant int NODE_13_DROPLIST_ITEM [[function_constant(32)]];
constant int NODE_13_DROPLIST_ITEM_tmp = is_function_constant_defined(NODE_13_DROPLIST_ITEM) ? NODE_13_DROPLIST_ITEM : 0;
constant int NODE_27_DROPLIST_ITEM [[function_constant(33)]];
constant int NODE_27_DROPLIST_ITEM_tmp = is_function_constant_defined(NODE_27_DROPLIST_ITEM) ? NODE_27_DROPLIST_ITEM : 0;
constant int NODE_49_DROPLIST_ITEM [[function_constant(34)]];
constant int NODE_49_DROPLIST_ITEM_tmp = is_function_constant_defined(NODE_49_DROPLIST_ITEM) ? NODE_49_DROPLIST_ITEM : 0;
constant int NODE_69_DROPLIST_ITEM [[function_constant(35)]];
constant int NODE_69_DROPLIST_ITEM_tmp = is_function_constant_defined(NODE_69_DROPLIST_ITEM) ? NODE_69_DROPLIST_ITEM : 0;
constant int SC_SOFTWARE_WRAP_MODE_U_baseTex [[function_constant(36)]];
constant int SC_SOFTWARE_WRAP_MODE_U_baseTex_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_U_baseTex) ? SC_SOFTWARE_WRAP_MODE_U_baseTex : -1;
constant int SC_SOFTWARE_WRAP_MODE_U_intensityTexture [[function_constant(37)]];
constant int SC_SOFTWARE_WRAP_MODE_U_intensityTexture_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_U_intensityTexture) ? SC_SOFTWARE_WRAP_MODE_U_intensityTexture : -1;
constant int SC_SOFTWARE_WRAP_MODE_U_opacityTex [[function_constant(38)]];
constant int SC_SOFTWARE_WRAP_MODE_U_opacityTex_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_U_opacityTex) ? SC_SOFTWARE_WRAP_MODE_U_opacityTex : -1;
constant int SC_SOFTWARE_WRAP_MODE_V_baseTex [[function_constant(39)]];
constant int SC_SOFTWARE_WRAP_MODE_V_baseTex_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_V_baseTex) ? SC_SOFTWARE_WRAP_MODE_V_baseTex : -1;
constant int SC_SOFTWARE_WRAP_MODE_V_intensityTexture [[function_constant(40)]];
constant int SC_SOFTWARE_WRAP_MODE_V_intensityTexture_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_V_intensityTexture) ? SC_SOFTWARE_WRAP_MODE_V_intensityTexture : -1;
constant int SC_SOFTWARE_WRAP_MODE_V_opacityTex [[function_constant(41)]];
constant int SC_SOFTWARE_WRAP_MODE_V_opacityTex_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_V_opacityTex) ? SC_SOFTWARE_WRAP_MODE_V_opacityTex : -1;
constant int baseTexLayout [[function_constant(42)]];
constant int baseTexLayout_tmp = is_function_constant_defined(baseTexLayout) ? baseTexLayout : 0;
constant int intensityTextureLayout [[function_constant(43)]];
constant int intensityTextureLayout_tmp = is_function_constant_defined(intensityTextureLayout) ? intensityTextureLayout : 0;
constant int opacityTexLayout [[function_constant(44)]];
constant int opacityTexLayout_tmp = is_function_constant_defined(opacityTexLayout) ? opacityTexLayout : 0;
constant int sc_BlendMode [[function_constant(45)]];
constant int sc_BlendMode_tmp = is_function_constant_defined(sc_BlendMode) ? sc_BlendMode : 0;
constant int sc_DepthBufferMode [[function_constant(46)]];
constant int sc_DepthBufferMode_tmp = is_function_constant_defined(sc_DepthBufferMode) ? sc_DepthBufferMode : 0;
constant int sc_RenderingSpace [[function_constant(47)]];
constant int sc_RenderingSpace_tmp = is_function_constant_defined(sc_RenderingSpace) ? sc_RenderingSpace : -1;
constant int sc_ScreenTextureLayout [[function_constant(48)]];
constant int sc_ScreenTextureLayout_tmp = is_function_constant_defined(sc_ScreenTextureLayout) ? sc_ScreenTextureLayout : 0;
constant int sc_ShaderCacheConstant [[function_constant(49)]];
constant int sc_ShaderCacheConstant_tmp = is_function_constant_defined(sc_ShaderCacheConstant) ? sc_ShaderCacheConstant : 0;
constant int sc_SimulatedShadingRate [[function_constant(50)]];
constant int sc_SimulatedShadingRate_tmp = is_function_constant_defined(sc_SimulatedShadingRate) ? sc_SimulatedShadingRate : 0;
constant int sc_SkinBonesCount [[function_constant(51)]];
constant int sc_SkinBonesCount_tmp = is_function_constant_defined(sc_SkinBonesCount) ? sc_SkinBonesCount : 0;
constant int sc_SoftwareBlendMode [[function_constant(52)]];
constant int sc_SoftwareBlendMode_tmp = is_function_constant_defined(sc_SoftwareBlendMode) ? sc_SoftwareBlendMode : 0;
constant int sc_StereoRenderingMode [[function_constant(53)]];
constant int sc_StereoRenderingMode_tmp = is_function_constant_defined(sc_StereoRenderingMode) ? sc_StereoRenderingMode : 0;
constant int sc_StereoRendering_IsClipDistanceEnabled [[function_constant(54)]];
constant int sc_StereoRendering_IsClipDistanceEnabled_tmp = is_function_constant_defined(sc_StereoRendering_IsClipDistanceEnabled) ? sc_StereoRendering_IsClipDistanceEnabled : 0;

namespace SNAP_VS {
struct sc_Vertex_t
{
float4 position;
float3 normal;
float3 tangent;
float2 texture0;
float2 texture1;
};
struct sc_DrawCallUBO_obj
{
float4x4 sc_ModelMatrix;
float4x4 sc_ModelMatrixInverse;
float3x3 sc_NormalMatrix;
float sc_ShadowDensity;
float4 sc_ShadowColor;
float4x4 sc_ProjectorMatrix;
float4 weights0;
float4 weights1;
int sc_ViewMask;
};
struct userUniformsObj
{
float2 sc_TAAJitterOffset;
float4x4 sc_PrevFrameModelMatrix;
float4 voxelization_params_0;
float4 voxelization_params_frustum_lrbt;
float4 voxelization_params_frustum_nf;
float3 voxelization_params_camera_pos;
float4x4 sc_ModelMatrixVoxelization;
float correctedIntensity;
float3x3 intensityTextureTransform;
float4 intensityTextureUvMinMax;
float4 intensityTextureBorderColor;
int PreviewEnabled;
float alphaTestThreshold;
float4 baseColor;
float3x3 baseTexTransform;
float4 baseTexUvMinMax;
float4 baseTexBorderColor;
float2 uv2Scale;
float2 uv2Offset;
float2 uv3Scale;
float2 uv3Offset;
float3x3 opacityTexTransform;
float4 opacityTexUvMinMax;
float4 opacityTexBorderColor;
float opacityMul;
float Port_Speed_N022;
float Port_Speed_N063;
float4 Port_Default_N369;
float Port_Default_N204;
float depthRef;
};
struct sc_Camera_t
{
float3 position;
float aspect;
float2 clipPlanes;
};
struct sc_CameraUBO_obj
{
float4 sc_Time;
float4 sc_UniformConstants;
float4x4 sc_ViewProjectionMatrixArray[4];
float4x4 sc_ViewProjectionMatrixInverseArray[4];
float4x4 sc_ProjectionMatrixArray[4];
float4x4 sc_ProjectionMatrixInverseArray[4];
float4x4 sc_ViewMatrixArray[4];
float4x4 sc_ViewMatrixInverseArray[4];
float4x4 sc_PrevFrameViewProjectionMatrixArray[4];
float4 sc_CurrentRenderTargetDims;
float4 sc_WindowToViewportTransform;
float4 sc_StereoClipPlanes[2];
sc_Camera_t sc_Camera;
};
struct sc_Bone_t
{
float4 boneMatrix[3];
float4 normalMatrix[3];
};
struct sc_BonesUBO_obj
{
sc_Bone_t sc_Bones[1];
};
struct sc_RTCasterUBO_obj
{
uint4 sc_RayTracingCasterConfiguration;
uint4 sc_RayTracingCasterOffsetPNTC;
uint4 sc_RayTracingCasterOffsetTexture;
uint4 sc_RayTracingCasterFormatPNTC;
uint4 sc_RayTracingCasterFormatTexture;
};
struct ssPreviewInfo
{
float4 Color;
bool Saved;
};
struct sc_RayTracingCasterIndexBuffer_obj
{
uint sc_RayTracingCasterTriangles[1];
};
struct sc_RayTracingCasterVertexBuffer_obj
{
float sc_RayTracingCasterVertices[1];
};
struct sc_RayTracingCasterNonAnimatedVertexBuffer_obj
{
float sc_RayTracingCasterNonAnimatedVertices[1];
};
struct sc_Set0
{
const device sc_RayTracingCasterIndexBuffer_obj* sc_RayTracingCasterIndexBuffer [[id(0)]];
const device sc_RayTracingCasterVertexBuffer_obj* sc_RayTracingCasterVertexBuffer [[id(1)]];
const device sc_RayTracingCasterNonAnimatedVertexBuffer_obj* sc_RayTracingCasterNonAnimatedVertexBuffer [[id(2)]];
texture2d<float> baseTex [[id(3)]];
texture2d<float> intensityTexture [[id(4)]];
texture2d<float> opacityTex [[id(5)]];
texture2d<uint> sc_RayTracingHitCasterIdAndBarycentric [[id(16)]];
texture2d<float> sc_RayTracingRayDirection [[id(17)]];
texture2d<float> sc_ScreenTexture [[id(19)]];
sampler baseTexSmpSC [[id(25)]];
sampler intensityTextureSmpSC [[id(26)]];
sampler opacityTexSmpSC [[id(27)]];
sampler sc_RayTracingHitCasterIdAndBarycentricSmpSC [[id(31)]];
sampler sc_RayTracingRayDirectionSmpSC [[id(32)]];
sampler sc_ScreenTextureSmpSC [[id(34)]];
};
struct sc_Set1
{
constant sc_CameraUBO_obj* sc_CameraUBO [[id(1)]];
};
struct sc_Set2
{
constant userUniformsObj* UserUniforms [[id(0)]];
constant sc_DrawCallUBO_obj* sc_DrawCallUBO [[id(3)]];
constant sc_RTCasterUBO_obj* sc_RTCasterUBO [[id(5)]];
constant sc_BonesUBO_obj* sc_BonesUBO [[id(6)]];
};
struct main_vert_out
{
float4 varPosAndMotion [[user(locn0)]];
float4 varNormalAndMotion [[user(locn1)]];
float4 varTangent [[user(locn2)]];
float4 varTex01 [[user(locn3)]];
float4 varScreenPos [[user(locn4)]];
int varStereoViewID [[user(locn8)]];
float varClipDistance [[user(locn9)]];
float4 PreviewVertexColor [[user(locn11)]];
float PreviewVertexSaved [[user(locn12)]];
float4 gl_Position [[position]];
};
struct main_vert_in
{
float4 position [[attribute(0)]];
float3 normal [[attribute(1)]];
float4 tangent [[attribute(2)]];
float2 texture0 [[attribute(3)]];
float2 texture1 [[attribute(4)]];
float4 boneData [[attribute(5)]];
float3 blendShape0Pos [[attribute(6)]];
float3 blendShape1Pos [[attribute(7)]];
float3 blendShape2Pos [[attribute(8)]];
float3 blendShape3Pos [[attribute(9)]];
float3 blendShape4Pos [[attribute(10)]];
float3 blendShape5Pos [[attribute(11)]];
float3 blendShape0Normal [[attribute(12)]];
float3 blendShape1Normal [[attribute(13)]];
float3 blendShape2Normal [[attribute(14)]];
float4 color [[attribute(18)]];
};
void sc_SetClipPosition(thread float4& clipPosition,thread uint& gl_InstanceIndex,thread float4& gl_Position,constant sc_DrawCallUBO_obj& sc_DrawCallUBO,constant sc_CameraUBO_obj& sc_CameraUBO,thread float& varClipDistance,thread int& varStereoViewID)
{
if (sc_ShaderCacheConstant_tmp!=0)
{
clipPosition.x+=(sc_CameraUBO.sc_UniformConstants.x*float(sc_ShaderCacheConstant_tmp));
}
if (sc_StereoRenderingMode_tmp>0)
{
if ((sc_DrawCallUBO.sc_ViewMask&(1<<(gl_InstanceIndex%2)))==0)
{
gl_Position=float4(0.0,0.0,-2.0,1.0);
return;
}
varStereoViewID=gl_InstanceIndex%2;
}
float4 param=clipPosition;
if (sc_StereoRenderingMode_tmp==1)
{
float l9_1=dot(param,sc_CameraUBO.sc_StereoClipPlanes[gl_InstanceIndex%2]);
float l9_2=l9_1;
if (sc_StereoRendering_IsClipDistanceEnabled_tmp==1)
{
}
else
{
varClipDistance=l9_2;
}
}
float4 fixedClipPosition=float4(clipPosition.x,-clipPosition.y,(clipPosition.z*0.5)+(clipPosition.w*0.5),clipPosition.w);
float4 param_1=fixedClipPosition;
gl_Position=param_1;
}
int sc_GetLocalInstanceID(thread uint& gl_InstanceIndex)
{
if (sc_StereoRenderingMode_tmp==1)
{
return gl_InstanceIndex/2;
}
else
{
return gl_InstanceIndex;
}
}
vertex main_vert_out main_vert(main_vert_in in [[stage_in]],constant sc_Set0& sc_set0 [[buffer(0)]],constant sc_Set1& sc_set1 [[buffer(1)]],constant sc_Set2& sc_set2 [[buffer(2)]],uint gl_InstanceIndex [[instance_id]])
{
main_vert_out out={};
if ((*sc_set2.sc_RTCasterUBO).sc_RayTracingCasterConfiguration.x!=0u)
{
float4 param=float4(in.position.xy,(*sc_set2.UserUniforms).depthRef+(1e-10*in.position.z),1.0+(1e-10*in.position.w));
sc_SetClipPosition(param,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
return out;
}
out.PreviewVertexColor=float4(0.5);
ssPreviewInfo PreviewInfo;
PreviewInfo.Color=float4(0.5);
PreviewInfo.Saved=false;
out.PreviewVertexSaved=0.0;
sc_Vertex_t l9_0;
l9_0.position=in.position;
l9_0.normal=in.normal;
l9_0.tangent=in.tangent.xyz;
l9_0.texture0=in.texture0;
l9_0.texture1=in.texture1;
sc_Vertex_t l9_1=l9_0;
sc_Vertex_t param_1=l9_1;
if ((int(sc_Voxelization_tmp)!=0))
{
sc_Vertex_t l9_2=param_1;
param_1=l9_2;
}
sc_Vertex_t l9_3=param_1;
if ((int(sc_VertexBlending_tmp)!=0))
{
if ((int(sc_VertexBlendingUseNormals_tmp)!=0))
{
sc_Vertex_t l9_4=l9_3;
float3 l9_5=in.blendShape0Pos;
float3 l9_6=in.blendShape0Normal;
float l9_7=(*sc_set2.sc_DrawCallUBO).weights0.x;
sc_Vertex_t l9_8=l9_4;
float3 l9_9=l9_5;
float l9_10=l9_7;
float3 l9_11=l9_8.position.xyz+(l9_9*l9_10);
l9_8.position=float4(l9_11.x,l9_11.y,l9_11.z,l9_8.position.w);
l9_4=l9_8;
l9_4.normal+=(l9_6*l9_7);
l9_3=l9_4;
sc_Vertex_t l9_12=l9_3;
float3 l9_13=in.blendShape1Pos;
float3 l9_14=in.blendShape1Normal;
float l9_15=(*sc_set2.sc_DrawCallUBO).weights0.y;
sc_Vertex_t l9_16=l9_12;
float3 l9_17=l9_13;
float l9_18=l9_15;
float3 l9_19=l9_16.position.xyz+(l9_17*l9_18);
l9_16.position=float4(l9_19.x,l9_19.y,l9_19.z,l9_16.position.w);
l9_12=l9_16;
l9_12.normal+=(l9_14*l9_15);
l9_3=l9_12;
sc_Vertex_t l9_20=l9_3;
float3 l9_21=in.blendShape2Pos;
float3 l9_22=in.blendShape2Normal;
float l9_23=(*sc_set2.sc_DrawCallUBO).weights0.z;
sc_Vertex_t l9_24=l9_20;
float3 l9_25=l9_21;
float l9_26=l9_23;
float3 l9_27=l9_24.position.xyz+(l9_25*l9_26);
l9_24.position=float4(l9_27.x,l9_27.y,l9_27.z,l9_24.position.w);
l9_20=l9_24;
l9_20.normal+=(l9_22*l9_23);
l9_3=l9_20;
}
else
{
sc_Vertex_t l9_28=l9_3;
float3 l9_29=in.blendShape0Pos;
float l9_30=(*sc_set2.sc_DrawCallUBO).weights0.x;
float3 l9_31=l9_28.position.xyz+(l9_29*l9_30);
l9_28.position=float4(l9_31.x,l9_31.y,l9_31.z,l9_28.position.w);
l9_3=l9_28;
sc_Vertex_t l9_32=l9_3;
float3 l9_33=in.blendShape1Pos;
float l9_34=(*sc_set2.sc_DrawCallUBO).weights0.y;
float3 l9_35=l9_32.position.xyz+(l9_33*l9_34);
l9_32.position=float4(l9_35.x,l9_35.y,l9_35.z,l9_32.position.w);
l9_3=l9_32;
sc_Vertex_t l9_36=l9_3;
float3 l9_37=in.blendShape2Pos;
float l9_38=(*sc_set2.sc_DrawCallUBO).weights0.z;
float3 l9_39=l9_36.position.xyz+(l9_37*l9_38);
l9_36.position=float4(l9_39.x,l9_39.y,l9_39.z,l9_36.position.w);
l9_3=l9_36;
sc_Vertex_t l9_40=l9_3;
float3 l9_41=in.blendShape3Pos;
float l9_42=(*sc_set2.sc_DrawCallUBO).weights0.w;
float3 l9_43=l9_40.position.xyz+(l9_41*l9_42);
l9_40.position=float4(l9_43.x,l9_43.y,l9_43.z,l9_40.position.w);
l9_3=l9_40;
sc_Vertex_t l9_44=l9_3;
float3 l9_45=in.blendShape4Pos;
float l9_46=(*sc_set2.sc_DrawCallUBO).weights1.x;
float3 l9_47=l9_44.position.xyz+(l9_45*l9_46);
l9_44.position=float4(l9_47.x,l9_47.y,l9_47.z,l9_44.position.w);
l9_3=l9_44;
sc_Vertex_t l9_48=l9_3;
float3 l9_49=in.blendShape5Pos;
float l9_50=(*sc_set2.sc_DrawCallUBO).weights1.y;
float3 l9_51=l9_48.position.xyz+(l9_49*l9_50);
l9_48.position=float4(l9_51.x,l9_51.y,l9_51.z,l9_48.position.w);
l9_3=l9_48;
}
}
param_1=l9_3;
sc_Vertex_t l9_52=param_1;
float4 l9_53=l9_52.position;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_54=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_54=float4(1.0,fract(in.boneData.yzw));
l9_54.x-=dot(l9_54.yzw,float3(1.0));
}
float4 l9_55=l9_54;
float4 l9_56=l9_55;
int l9_57=int(in.boneData.x);
int l9_58=int(in.boneData.y);
int l9_59=int(in.boneData.z);
int l9_60=int(in.boneData.w);
int l9_61=l9_57;
float4 l9_62=l9_53;
float3 l9_63=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_64=l9_61;
float4 l9_65=(*sc_set2.sc_BonesUBO).sc_Bones[l9_64].boneMatrix[0];
float4 l9_66=(*sc_set2.sc_BonesUBO).sc_Bones[l9_64].boneMatrix[1];
float4 l9_67=(*sc_set2.sc_BonesUBO).sc_Bones[l9_64].boneMatrix[2];
float4 l9_68[3];
l9_68[0]=l9_65;
l9_68[1]=l9_66;
l9_68[2]=l9_67;
l9_63=float3(dot(l9_62,l9_68[0]),dot(l9_62,l9_68[1]),dot(l9_62,l9_68[2]));
}
else
{
l9_63=l9_62.xyz;
}
float3 l9_69=l9_63;
float3 l9_70=l9_69;
float l9_71=l9_56.x;
int l9_72=l9_58;
float4 l9_73=l9_53;
float3 l9_74=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_75=l9_72;
float4 l9_76=(*sc_set2.sc_BonesUBO).sc_Bones[l9_75].boneMatrix[0];
float4 l9_77=(*sc_set2.sc_BonesUBO).sc_Bones[l9_75].boneMatrix[1];
float4 l9_78=(*sc_set2.sc_BonesUBO).sc_Bones[l9_75].boneMatrix[2];
float4 l9_79[3];
l9_79[0]=l9_76;
l9_79[1]=l9_77;
l9_79[2]=l9_78;
l9_74=float3(dot(l9_73,l9_79[0]),dot(l9_73,l9_79[1]),dot(l9_73,l9_79[2]));
}
else
{
l9_74=l9_73.xyz;
}
float3 l9_80=l9_74;
float3 l9_81=l9_80;
float l9_82=l9_56.y;
int l9_83=l9_59;
float4 l9_84=l9_53;
float3 l9_85=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_86=l9_83;
float4 l9_87=(*sc_set2.sc_BonesUBO).sc_Bones[l9_86].boneMatrix[0];
float4 l9_88=(*sc_set2.sc_BonesUBO).sc_Bones[l9_86].boneMatrix[1];
float4 l9_89=(*sc_set2.sc_BonesUBO).sc_Bones[l9_86].boneMatrix[2];
float4 l9_90[3];
l9_90[0]=l9_87;
l9_90[1]=l9_88;
l9_90[2]=l9_89;
l9_85=float3(dot(l9_84,l9_90[0]),dot(l9_84,l9_90[1]),dot(l9_84,l9_90[2]));
}
else
{
l9_85=l9_84.xyz;
}
float3 l9_91=l9_85;
float3 l9_92=l9_91;
float l9_93=l9_56.z;
int l9_94=l9_60;
float4 l9_95=l9_53;
float3 l9_96=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_97=l9_94;
float4 l9_98=(*sc_set2.sc_BonesUBO).sc_Bones[l9_97].boneMatrix[0];
float4 l9_99=(*sc_set2.sc_BonesUBO).sc_Bones[l9_97].boneMatrix[1];
float4 l9_100=(*sc_set2.sc_BonesUBO).sc_Bones[l9_97].boneMatrix[2];
float4 l9_101[3];
l9_101[0]=l9_98;
l9_101[1]=l9_99;
l9_101[2]=l9_100;
l9_96=float3(dot(l9_95,l9_101[0]),dot(l9_95,l9_101[1]),dot(l9_95,l9_101[2]));
}
else
{
l9_96=l9_95.xyz;
}
float3 l9_102=l9_96;
float3 l9_103=(((l9_70*l9_71)+(l9_81*l9_82))+(l9_92*l9_93))+(l9_102*l9_56.w);
l9_53=float4(l9_103.x,l9_103.y,l9_103.z,l9_53.w);
}
l9_52.position=l9_53;
float3 l9_104=l9_52.normal;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_105=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_105=float4(1.0,fract(in.boneData.yzw));
l9_105.x-=dot(l9_105.yzw,float3(1.0));
}
float4 l9_106=l9_105;
float4 l9_107=l9_106;
int l9_108=int(in.boneData.x);
int l9_109=int(in.boneData.y);
int l9_110=int(in.boneData.z);
int l9_111=int(in.boneData.w);
int l9_112=l9_108;
float3x3 l9_113=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_112].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_112].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_112].normalMatrix[2].xyz));
float3x3 l9_114=l9_113;
float3x3 l9_115=l9_114;
int l9_116=l9_109;
float3x3 l9_117=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_116].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_116].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_116].normalMatrix[2].xyz));
float3x3 l9_118=l9_117;
float3x3 l9_119=l9_118;
int l9_120=l9_110;
float3x3 l9_121=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_120].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_120].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_120].normalMatrix[2].xyz));
float3x3 l9_122=l9_121;
float3x3 l9_123=l9_122;
int l9_124=l9_111;
float3x3 l9_125=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_124].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_124].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_124].normalMatrix[2].xyz));
float3x3 l9_126=l9_125;
float3x3 l9_127=l9_126;
l9_104=((((l9_115*l9_104)*l9_107.x)+((l9_119*l9_104)*l9_107.y))+((l9_123*l9_104)*l9_107.z))+((l9_127*l9_104)*l9_107.w);
}
l9_52.normal=l9_104;
float3 l9_128=l9_52.tangent;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_129=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_129=float4(1.0,fract(in.boneData.yzw));
l9_129.x-=dot(l9_129.yzw,float3(1.0));
}
float4 l9_130=l9_129;
float4 l9_131=l9_130;
int l9_132=int(in.boneData.x);
int l9_133=int(in.boneData.y);
int l9_134=int(in.boneData.z);
int l9_135=int(in.boneData.w);
int l9_136=l9_132;
float3x3 l9_137=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_136].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_136].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_136].normalMatrix[2].xyz));
float3x3 l9_138=l9_137;
float3x3 l9_139=l9_138;
int l9_140=l9_133;
float3x3 l9_141=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_140].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_140].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_140].normalMatrix[2].xyz));
float3x3 l9_142=l9_141;
float3x3 l9_143=l9_142;
int l9_144=l9_134;
float3x3 l9_145=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_144].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_144].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_144].normalMatrix[2].xyz));
float3x3 l9_146=l9_145;
float3x3 l9_147=l9_146;
int l9_148=l9_135;
float3x3 l9_149=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_148].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_148].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_148].normalMatrix[2].xyz));
float3x3 l9_150=l9_149;
float3x3 l9_151=l9_150;
l9_128=((((l9_139*l9_128)*l9_131.x)+((l9_143*l9_128)*l9_131.y))+((l9_147*l9_128)*l9_131.z))+((l9_151*l9_128)*l9_131.w);
}
l9_52.tangent=l9_128;
param_1=l9_52;
if (sc_RenderingSpace_tmp==3)
{
out.varPosAndMotion=float4(float3(0.0).x,float3(0.0).y,float3(0.0).z,out.varPosAndMotion.w);
out.varNormalAndMotion=float4(param_1.normal.x,param_1.normal.y,param_1.normal.z,out.varNormalAndMotion.w);
out.varTangent=float4(param_1.tangent.x,param_1.tangent.y,param_1.tangent.z,out.varTangent.w);
}
else
{
if (sc_RenderingSpace_tmp==4)
{
out.varPosAndMotion=float4(float3(0.0).x,float3(0.0).y,float3(0.0).z,out.varPosAndMotion.w);
out.varNormalAndMotion=float4(param_1.normal.x,param_1.normal.y,param_1.normal.z,out.varNormalAndMotion.w);
out.varTangent=float4(param_1.tangent.x,param_1.tangent.y,param_1.tangent.z,out.varTangent.w);
}
else
{
if (sc_RenderingSpace_tmp==2)
{
out.varPosAndMotion=float4(param_1.position.xyz.x,param_1.position.xyz.y,param_1.position.xyz.z,out.varPosAndMotion.w);
out.varNormalAndMotion=float4(param_1.normal.x,param_1.normal.y,param_1.normal.z,out.varNormalAndMotion.w);
out.varTangent=float4(param_1.tangent.x,param_1.tangent.y,param_1.tangent.z,out.varTangent.w);
}
else
{
if (sc_RenderingSpace_tmp==1)
{
float3 l9_152=((*sc_set2.sc_DrawCallUBO).sc_ModelMatrix*param_1.position).xyz;
out.varPosAndMotion=float4(l9_152.x,l9_152.y,l9_152.z,out.varPosAndMotion.w);
float3 l9_153=(*sc_set2.sc_DrawCallUBO).sc_NormalMatrix*param_1.normal;
out.varNormalAndMotion=float4(l9_153.x,l9_153.y,l9_153.z,out.varNormalAndMotion.w);
float3 l9_154=(*sc_set2.sc_DrawCallUBO).sc_NormalMatrix*param_1.tangent;
out.varTangent=float4(l9_154.x,l9_154.y,l9_154.z,out.varTangent.w);
}
}
}
}
if ((*sc_set2.UserUniforms).PreviewEnabled==1)
{
param_1.texture0.x=1.0-param_1.texture0.x;
}
sc_Vertex_t v=param_1;
float3 WorldPosition=out.varPosAndMotion.xyz;
float3 WorldNormal=out.varNormalAndMotion.xyz;
float3 WorldTangent=out.varTangent.xyz;
if ((*sc_set2.UserUniforms).PreviewEnabled==1)
{
WorldPosition=out.varPosAndMotion.xyz;
WorldNormal=out.varNormalAndMotion.xyz;
WorldTangent=out.varTangent.xyz;
}
sc_Vertex_t param_2=v;
float3 param_3=WorldPosition;
float3 param_4=WorldNormal;
float3 param_5=WorldTangent;
float4 param_6=v.position;
out.varPosAndMotion=float4(param_3.x,param_3.y,param_3.z,out.varPosAndMotion.w);
float3 l9_155=normalize(param_4);
out.varNormalAndMotion=float4(l9_155.x,l9_155.y,l9_155.z,out.varNormalAndMotion.w);
float3 l9_156=normalize(param_5);
out.varTangent=float4(l9_156.x,l9_156.y,l9_156.z,out.varTangent.w);
out.varTangent.w=in.tangent.w;
float4 l9_157=float4(0.0);
if (sc_RenderingSpace_tmp==3)
{
l9_157=param_6;
}
else
{
if (sc_RenderingSpace_tmp==4)
{
int l9_158=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_158=0;
}
else
{
l9_158=gl_InstanceIndex%2;
}
int l9_159=l9_158;
l9_157=(((*sc_set1.sc_CameraUBO).sc_ViewMatrixArray[l9_159]*(*sc_set2.sc_DrawCallUBO).sc_ModelMatrix)*param_2.position)*float4(1.0/(*sc_set1.sc_CameraUBO).sc_Camera.aspect,1.0,1.0,1.0);
}
else
{
if (sc_RenderingSpace_tmp==2)
{
int l9_160=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_160=0;
}
else
{
l9_160=gl_InstanceIndex%2;
}
int l9_161=l9_160;
l9_157=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_161]*float4(out.varPosAndMotion.xyz,1.0);
}
else
{
if (sc_RenderingSpace_tmp==1)
{
int l9_162=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_162=0;
}
else
{
l9_162=gl_InstanceIndex%2;
}
int l9_163=l9_162;
l9_157=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_163]*float4(out.varPosAndMotion.xyz,1.0);
}
}
}
}
out.varTex01=float4(param_2.texture0,param_2.texture1);
float4 l9_164=l9_157;
if (sc_DepthBufferMode_tmp==1)
{
int l9_165=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_165=0;
}
else
{
l9_165=gl_InstanceIndex%2;
}
int l9_166=l9_165;
if ((*sc_set1.sc_CameraUBO).sc_ProjectionMatrixArray[l9_166][2].w!=0.0)
{
float l9_167=2.0/log2((*sc_set1.sc_CameraUBO).sc_Camera.clipPlanes.y+1.0);
l9_164.z=((log2(fast::max((*sc_set1.sc_CameraUBO).sc_Camera.clipPlanes.x,1.0+l9_164.w))*l9_167)-1.0)*l9_164.w;
}
}
float4 l9_168=l9_164;
l9_157=l9_168;
float4 l9_169=l9_157;
if ((int(sc_TAAEnabled_tmp)!=0))
{
float2 l9_170=l9_169.xy+((*sc_set2.UserUniforms).sc_TAAJitterOffset*l9_169.w);
l9_169=float4(l9_170.x,l9_170.y,l9_169.z,l9_169.w);
}
float4 l9_171=l9_169;
l9_157=l9_171;
float4 l9_172=l9_157;
sc_SetClipPosition(l9_172,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
if ((int(sc_Voxelization_tmp)!=0))
{
sc_Vertex_t l9_173=param_2;
sc_Vertex_t l9_174=l9_173;
if ((int(sc_VertexBlending_tmp)!=0))
{
if ((int(sc_VertexBlendingUseNormals_tmp)!=0))
{
sc_Vertex_t l9_175=l9_174;
float3 l9_176=in.blendShape0Pos;
float3 l9_177=in.blendShape0Normal;
float l9_178=(*sc_set2.sc_DrawCallUBO).weights0.x;
sc_Vertex_t l9_179=l9_175;
float3 l9_180=l9_176;
float l9_181=l9_178;
float3 l9_182=l9_179.position.xyz+(l9_180*l9_181);
l9_179.position=float4(l9_182.x,l9_182.y,l9_182.z,l9_179.position.w);
l9_175=l9_179;
l9_175.normal+=(l9_177*l9_178);
l9_174=l9_175;
sc_Vertex_t l9_183=l9_174;
float3 l9_184=in.blendShape1Pos;
float3 l9_185=in.blendShape1Normal;
float l9_186=(*sc_set2.sc_DrawCallUBO).weights0.y;
sc_Vertex_t l9_187=l9_183;
float3 l9_188=l9_184;
float l9_189=l9_186;
float3 l9_190=l9_187.position.xyz+(l9_188*l9_189);
l9_187.position=float4(l9_190.x,l9_190.y,l9_190.z,l9_187.position.w);
l9_183=l9_187;
l9_183.normal+=(l9_185*l9_186);
l9_174=l9_183;
sc_Vertex_t l9_191=l9_174;
float3 l9_192=in.blendShape2Pos;
float3 l9_193=in.blendShape2Normal;
float l9_194=(*sc_set2.sc_DrawCallUBO).weights0.z;
sc_Vertex_t l9_195=l9_191;
float3 l9_196=l9_192;
float l9_197=l9_194;
float3 l9_198=l9_195.position.xyz+(l9_196*l9_197);
l9_195.position=float4(l9_198.x,l9_198.y,l9_198.z,l9_195.position.w);
l9_191=l9_195;
l9_191.normal+=(l9_193*l9_194);
l9_174=l9_191;
}
else
{
sc_Vertex_t l9_199=l9_174;
float3 l9_200=in.blendShape0Pos;
float l9_201=(*sc_set2.sc_DrawCallUBO).weights0.x;
float3 l9_202=l9_199.position.xyz+(l9_200*l9_201);
l9_199.position=float4(l9_202.x,l9_202.y,l9_202.z,l9_199.position.w);
l9_174=l9_199;
sc_Vertex_t l9_203=l9_174;
float3 l9_204=in.blendShape1Pos;
float l9_205=(*sc_set2.sc_DrawCallUBO).weights0.y;
float3 l9_206=l9_203.position.xyz+(l9_204*l9_205);
l9_203.position=float4(l9_206.x,l9_206.y,l9_206.z,l9_203.position.w);
l9_174=l9_203;
sc_Vertex_t l9_207=l9_174;
float3 l9_208=in.blendShape2Pos;
float l9_209=(*sc_set2.sc_DrawCallUBO).weights0.z;
float3 l9_210=l9_207.position.xyz+(l9_208*l9_209);
l9_207.position=float4(l9_210.x,l9_210.y,l9_210.z,l9_207.position.w);
l9_174=l9_207;
sc_Vertex_t l9_211=l9_174;
float3 l9_212=in.blendShape3Pos;
float l9_213=(*sc_set2.sc_DrawCallUBO).weights0.w;
float3 l9_214=l9_211.position.xyz+(l9_212*l9_213);
l9_211.position=float4(l9_214.x,l9_214.y,l9_214.z,l9_211.position.w);
l9_174=l9_211;
sc_Vertex_t l9_215=l9_174;
float3 l9_216=in.blendShape4Pos;
float l9_217=(*sc_set2.sc_DrawCallUBO).weights1.x;
float3 l9_218=l9_215.position.xyz+(l9_216*l9_217);
l9_215.position=float4(l9_218.x,l9_218.y,l9_218.z,l9_215.position.w);
l9_174=l9_215;
sc_Vertex_t l9_219=l9_174;
float3 l9_220=in.blendShape5Pos;
float l9_221=(*sc_set2.sc_DrawCallUBO).weights1.y;
float3 l9_222=l9_219.position.xyz+(l9_220*l9_221);
l9_219.position=float4(l9_222.x,l9_222.y,l9_222.z,l9_219.position.w);
l9_174=l9_219;
}
}
l9_173=l9_174;
sc_Vertex_t l9_223=l9_173;
float4 l9_224=l9_223.position;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_225=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_225=float4(1.0,fract(in.boneData.yzw));
l9_225.x-=dot(l9_225.yzw,float3(1.0));
}
float4 l9_226=l9_225;
float4 l9_227=l9_226;
int l9_228=int(in.boneData.x);
int l9_229=int(in.boneData.y);
int l9_230=int(in.boneData.z);
int l9_231=int(in.boneData.w);
int l9_232=l9_228;
float4 l9_233=l9_224;
float3 l9_234=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_235=l9_232;
float4 l9_236=(*sc_set2.sc_BonesUBO).sc_Bones[l9_235].boneMatrix[0];
float4 l9_237=(*sc_set2.sc_BonesUBO).sc_Bones[l9_235].boneMatrix[1];
float4 l9_238=(*sc_set2.sc_BonesUBO).sc_Bones[l9_235].boneMatrix[2];
float4 l9_239[3];
l9_239[0]=l9_236;
l9_239[1]=l9_237;
l9_239[2]=l9_238;
l9_234=float3(dot(l9_233,l9_239[0]),dot(l9_233,l9_239[1]),dot(l9_233,l9_239[2]));
}
else
{
l9_234=l9_233.xyz;
}
float3 l9_240=l9_234;
float3 l9_241=l9_240;
float l9_242=l9_227.x;
int l9_243=l9_229;
float4 l9_244=l9_224;
float3 l9_245=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_246=l9_243;
float4 l9_247=(*sc_set2.sc_BonesUBO).sc_Bones[l9_246].boneMatrix[0];
float4 l9_248=(*sc_set2.sc_BonesUBO).sc_Bones[l9_246].boneMatrix[1];
float4 l9_249=(*sc_set2.sc_BonesUBO).sc_Bones[l9_246].boneMatrix[2];
float4 l9_250[3];
l9_250[0]=l9_247;
l9_250[1]=l9_248;
l9_250[2]=l9_249;
l9_245=float3(dot(l9_244,l9_250[0]),dot(l9_244,l9_250[1]),dot(l9_244,l9_250[2]));
}
else
{
l9_245=l9_244.xyz;
}
float3 l9_251=l9_245;
float3 l9_252=l9_251;
float l9_253=l9_227.y;
int l9_254=l9_230;
float4 l9_255=l9_224;
float3 l9_256=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_257=l9_254;
float4 l9_258=(*sc_set2.sc_BonesUBO).sc_Bones[l9_257].boneMatrix[0];
float4 l9_259=(*sc_set2.sc_BonesUBO).sc_Bones[l9_257].boneMatrix[1];
float4 l9_260=(*sc_set2.sc_BonesUBO).sc_Bones[l9_257].boneMatrix[2];
float4 l9_261[3];
l9_261[0]=l9_258;
l9_261[1]=l9_259;
l9_261[2]=l9_260;
l9_256=float3(dot(l9_255,l9_261[0]),dot(l9_255,l9_261[1]),dot(l9_255,l9_261[2]));
}
else
{
l9_256=l9_255.xyz;
}
float3 l9_262=l9_256;
float3 l9_263=l9_262;
float l9_264=l9_227.z;
int l9_265=l9_231;
float4 l9_266=l9_224;
float3 l9_267=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_268=l9_265;
float4 l9_269=(*sc_set2.sc_BonesUBO).sc_Bones[l9_268].boneMatrix[0];
float4 l9_270=(*sc_set2.sc_BonesUBO).sc_Bones[l9_268].boneMatrix[1];
float4 l9_271=(*sc_set2.sc_BonesUBO).sc_Bones[l9_268].boneMatrix[2];
float4 l9_272[3];
l9_272[0]=l9_269;
l9_272[1]=l9_270;
l9_272[2]=l9_271;
l9_267=float3(dot(l9_266,l9_272[0]),dot(l9_266,l9_272[1]),dot(l9_266,l9_272[2]));
}
else
{
l9_267=l9_266.xyz;
}
float3 l9_273=l9_267;
float3 l9_274=(((l9_241*l9_242)+(l9_252*l9_253))+(l9_263*l9_264))+(l9_273*l9_227.w);
l9_224=float4(l9_274.x,l9_274.y,l9_274.z,l9_224.w);
}
l9_223.position=l9_224;
float3 l9_275=l9_223.normal;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_276=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_276=float4(1.0,fract(in.boneData.yzw));
l9_276.x-=dot(l9_276.yzw,float3(1.0));
}
float4 l9_277=l9_276;
float4 l9_278=l9_277;
int l9_279=int(in.boneData.x);
int l9_280=int(in.boneData.y);
int l9_281=int(in.boneData.z);
int l9_282=int(in.boneData.w);
int l9_283=l9_279;
float3x3 l9_284=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_283].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_283].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_283].normalMatrix[2].xyz));
float3x3 l9_285=l9_284;
float3x3 l9_286=l9_285;
int l9_287=l9_280;
float3x3 l9_288=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_287].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_287].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_287].normalMatrix[2].xyz));
float3x3 l9_289=l9_288;
float3x3 l9_290=l9_289;
int l9_291=l9_281;
float3x3 l9_292=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_291].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_291].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_291].normalMatrix[2].xyz));
float3x3 l9_293=l9_292;
float3x3 l9_294=l9_293;
int l9_295=l9_282;
float3x3 l9_296=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_295].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_295].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_295].normalMatrix[2].xyz));
float3x3 l9_297=l9_296;
float3x3 l9_298=l9_297;
l9_275=((((l9_286*l9_275)*l9_278.x)+((l9_290*l9_275)*l9_278.y))+((l9_294*l9_275)*l9_278.z))+((l9_298*l9_275)*l9_278.w);
}
l9_223.normal=l9_275;
float3 l9_299=l9_223.tangent;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_300=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_300=float4(1.0,fract(in.boneData.yzw));
l9_300.x-=dot(l9_300.yzw,float3(1.0));
}
float4 l9_301=l9_300;
float4 l9_302=l9_301;
int l9_303=int(in.boneData.x);
int l9_304=int(in.boneData.y);
int l9_305=int(in.boneData.z);
int l9_306=int(in.boneData.w);
int l9_307=l9_303;
float3x3 l9_308=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_307].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_307].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_307].normalMatrix[2].xyz));
float3x3 l9_309=l9_308;
float3x3 l9_310=l9_309;
int l9_311=l9_304;
float3x3 l9_312=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_311].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_311].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_311].normalMatrix[2].xyz));
float3x3 l9_313=l9_312;
float3x3 l9_314=l9_313;
int l9_315=l9_305;
float3x3 l9_316=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_315].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_315].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_315].normalMatrix[2].xyz));
float3x3 l9_317=l9_316;
float3x3 l9_318=l9_317;
int l9_319=l9_306;
float3x3 l9_320=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_319].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_319].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_319].normalMatrix[2].xyz));
float3x3 l9_321=l9_320;
float3x3 l9_322=l9_321;
l9_299=((((l9_310*l9_299)*l9_302.x)+((l9_314*l9_299)*l9_302.y))+((l9_318*l9_299)*l9_302.z))+((l9_322*l9_299)*l9_302.w);
}
l9_223.tangent=l9_299;
l9_173=l9_223;
float l9_323=(*sc_set2.UserUniforms).voxelization_params_0.y;
float l9_324=(*sc_set2.UserUniforms).voxelization_params_0.z;
float l9_325=(*sc_set2.UserUniforms).voxelization_params_0.w;
float l9_326=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.x;
float l9_327=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.y;
float l9_328=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.z;
float l9_329=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.w;
float l9_330=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.x;
float l9_331=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.y;
float3 l9_332=(*sc_set2.UserUniforms).voxelization_params_camera_pos;
float l9_333=l9_323/l9_324;
int l9_334=sc_GetLocalInstanceID(gl_InstanceIndex);
l9_173.position=(*sc_set2.UserUniforms).sc_ModelMatrixVoxelization*l9_173.position;
float3 l9_335=l9_173.position.xyz;
float3 l9_336=float3(float(l9_334%int(l9_325))*l9_323,float(l9_334/int(l9_325))*l9_323,(float(l9_334)*l9_333)+l9_330);
float3 l9_337=l9_335+l9_336;
float4 l9_338=float4(l9_337-l9_332,1.0);
float l9_339=l9_326;
float l9_340=l9_327;
float l9_341=l9_328;
float l9_342=l9_329;
float l9_343=l9_330;
float l9_344=l9_331;
float4x4 l9_345=float4x4(float4(2.0/(l9_340-l9_339),0.0,0.0,(-(l9_340+l9_339))/(l9_340-l9_339)),float4(0.0,2.0/(l9_342-l9_341),0.0,(-(l9_342+l9_341))/(l9_342-l9_341)),float4(0.0,0.0,(-2.0)/(l9_344-l9_343),(-(l9_344+l9_343))/(l9_344-l9_343)),float4(0.0,0.0,0.0,1.0));
float4x4 l9_346=l9_345;
float4 l9_347=l9_346*l9_338;
l9_347.w=1.0;
out.varScreenPos=l9_347;
float4 l9_348=l9_347*1.0;
sc_SetClipPosition(l9_348,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
param_2=l9_173;
}
else
{
if ((int(sc_OutputBounds_tmp)!=0))
{
sc_Vertex_t l9_349=param_2;
sc_Vertex_t l9_350=l9_349;
if ((int(sc_VertexBlending_tmp)!=0))
{
if ((int(sc_VertexBlendingUseNormals_tmp)!=0))
{
sc_Vertex_t l9_351=l9_350;
float3 l9_352=in.blendShape0Pos;
float3 l9_353=in.blendShape0Normal;
float l9_354=(*sc_set2.sc_DrawCallUBO).weights0.x;
sc_Vertex_t l9_355=l9_351;
float3 l9_356=l9_352;
float l9_357=l9_354;
float3 l9_358=l9_355.position.xyz+(l9_356*l9_357);
l9_355.position=float4(l9_358.x,l9_358.y,l9_358.z,l9_355.position.w);
l9_351=l9_355;
l9_351.normal+=(l9_353*l9_354);
l9_350=l9_351;
sc_Vertex_t l9_359=l9_350;
float3 l9_360=in.blendShape1Pos;
float3 l9_361=in.blendShape1Normal;
float l9_362=(*sc_set2.sc_DrawCallUBO).weights0.y;
sc_Vertex_t l9_363=l9_359;
float3 l9_364=l9_360;
float l9_365=l9_362;
float3 l9_366=l9_363.position.xyz+(l9_364*l9_365);
l9_363.position=float4(l9_366.x,l9_366.y,l9_366.z,l9_363.position.w);
l9_359=l9_363;
l9_359.normal+=(l9_361*l9_362);
l9_350=l9_359;
sc_Vertex_t l9_367=l9_350;
float3 l9_368=in.blendShape2Pos;
float3 l9_369=in.blendShape2Normal;
float l9_370=(*sc_set2.sc_DrawCallUBO).weights0.z;
sc_Vertex_t l9_371=l9_367;
float3 l9_372=l9_368;
float l9_373=l9_370;
float3 l9_374=l9_371.position.xyz+(l9_372*l9_373);
l9_371.position=float4(l9_374.x,l9_374.y,l9_374.z,l9_371.position.w);
l9_367=l9_371;
l9_367.normal+=(l9_369*l9_370);
l9_350=l9_367;
}
else
{
sc_Vertex_t l9_375=l9_350;
float3 l9_376=in.blendShape0Pos;
float l9_377=(*sc_set2.sc_DrawCallUBO).weights0.x;
float3 l9_378=l9_375.position.xyz+(l9_376*l9_377);
l9_375.position=float4(l9_378.x,l9_378.y,l9_378.z,l9_375.position.w);
l9_350=l9_375;
sc_Vertex_t l9_379=l9_350;
float3 l9_380=in.blendShape1Pos;
float l9_381=(*sc_set2.sc_DrawCallUBO).weights0.y;
float3 l9_382=l9_379.position.xyz+(l9_380*l9_381);
l9_379.position=float4(l9_382.x,l9_382.y,l9_382.z,l9_379.position.w);
l9_350=l9_379;
sc_Vertex_t l9_383=l9_350;
float3 l9_384=in.blendShape2Pos;
float l9_385=(*sc_set2.sc_DrawCallUBO).weights0.z;
float3 l9_386=l9_383.position.xyz+(l9_384*l9_385);
l9_383.position=float4(l9_386.x,l9_386.y,l9_386.z,l9_383.position.w);
l9_350=l9_383;
sc_Vertex_t l9_387=l9_350;
float3 l9_388=in.blendShape3Pos;
float l9_389=(*sc_set2.sc_DrawCallUBO).weights0.w;
float3 l9_390=l9_387.position.xyz+(l9_388*l9_389);
l9_387.position=float4(l9_390.x,l9_390.y,l9_390.z,l9_387.position.w);
l9_350=l9_387;
sc_Vertex_t l9_391=l9_350;
float3 l9_392=in.blendShape4Pos;
float l9_393=(*sc_set2.sc_DrawCallUBO).weights1.x;
float3 l9_394=l9_391.position.xyz+(l9_392*l9_393);
l9_391.position=float4(l9_394.x,l9_394.y,l9_394.z,l9_391.position.w);
l9_350=l9_391;
sc_Vertex_t l9_395=l9_350;
float3 l9_396=in.blendShape5Pos;
float l9_397=(*sc_set2.sc_DrawCallUBO).weights1.y;
float3 l9_398=l9_395.position.xyz+(l9_396*l9_397);
l9_395.position=float4(l9_398.x,l9_398.y,l9_398.z,l9_395.position.w);
l9_350=l9_395;
}
}
l9_349=l9_350;
sc_Vertex_t l9_399=l9_349;
float4 l9_400=l9_399.position;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_401=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_401=float4(1.0,fract(in.boneData.yzw));
l9_401.x-=dot(l9_401.yzw,float3(1.0));
}
float4 l9_402=l9_401;
float4 l9_403=l9_402;
int l9_404=int(in.boneData.x);
int l9_405=int(in.boneData.y);
int l9_406=int(in.boneData.z);
int l9_407=int(in.boneData.w);
int l9_408=l9_404;
float4 l9_409=l9_400;
float3 l9_410=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_411=l9_408;
float4 l9_412=(*sc_set2.sc_BonesUBO).sc_Bones[l9_411].boneMatrix[0];
float4 l9_413=(*sc_set2.sc_BonesUBO).sc_Bones[l9_411].boneMatrix[1];
float4 l9_414=(*sc_set2.sc_BonesUBO).sc_Bones[l9_411].boneMatrix[2];
float4 l9_415[3];
l9_415[0]=l9_412;
l9_415[1]=l9_413;
l9_415[2]=l9_414;
l9_410=float3(dot(l9_409,l9_415[0]),dot(l9_409,l9_415[1]),dot(l9_409,l9_415[2]));
}
else
{
l9_410=l9_409.xyz;
}
float3 l9_416=l9_410;
float3 l9_417=l9_416;
float l9_418=l9_403.x;
int l9_419=l9_405;
float4 l9_420=l9_400;
float3 l9_421=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_422=l9_419;
float4 l9_423=(*sc_set2.sc_BonesUBO).sc_Bones[l9_422].boneMatrix[0];
float4 l9_424=(*sc_set2.sc_BonesUBO).sc_Bones[l9_422].boneMatrix[1];
float4 l9_425=(*sc_set2.sc_BonesUBO).sc_Bones[l9_422].boneMatrix[2];
float4 l9_426[3];
l9_426[0]=l9_423;
l9_426[1]=l9_424;
l9_426[2]=l9_425;
l9_421=float3(dot(l9_420,l9_426[0]),dot(l9_420,l9_426[1]),dot(l9_420,l9_426[2]));
}
else
{
l9_421=l9_420.xyz;
}
float3 l9_427=l9_421;
float3 l9_428=l9_427;
float l9_429=l9_403.y;
int l9_430=l9_406;
float4 l9_431=l9_400;
float3 l9_432=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_433=l9_430;
float4 l9_434=(*sc_set2.sc_BonesUBO).sc_Bones[l9_433].boneMatrix[0];
float4 l9_435=(*sc_set2.sc_BonesUBO).sc_Bones[l9_433].boneMatrix[1];
float4 l9_436=(*sc_set2.sc_BonesUBO).sc_Bones[l9_433].boneMatrix[2];
float4 l9_437[3];
l9_437[0]=l9_434;
l9_437[1]=l9_435;
l9_437[2]=l9_436;
l9_432=float3(dot(l9_431,l9_437[0]),dot(l9_431,l9_437[1]),dot(l9_431,l9_437[2]));
}
else
{
l9_432=l9_431.xyz;
}
float3 l9_438=l9_432;
float3 l9_439=l9_438;
float l9_440=l9_403.z;
int l9_441=l9_407;
float4 l9_442=l9_400;
float3 l9_443=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_444=l9_441;
float4 l9_445=(*sc_set2.sc_BonesUBO).sc_Bones[l9_444].boneMatrix[0];
float4 l9_446=(*sc_set2.sc_BonesUBO).sc_Bones[l9_444].boneMatrix[1];
float4 l9_447=(*sc_set2.sc_BonesUBO).sc_Bones[l9_444].boneMatrix[2];
float4 l9_448[3];
l9_448[0]=l9_445;
l9_448[1]=l9_446;
l9_448[2]=l9_447;
l9_443=float3(dot(l9_442,l9_448[0]),dot(l9_442,l9_448[1]),dot(l9_442,l9_448[2]));
}
else
{
l9_443=l9_442.xyz;
}
float3 l9_449=l9_443;
float3 l9_450=(((l9_417*l9_418)+(l9_428*l9_429))+(l9_439*l9_440))+(l9_449*l9_403.w);
l9_400=float4(l9_450.x,l9_450.y,l9_450.z,l9_400.w);
}
l9_399.position=l9_400;
float3 l9_451=l9_399.normal;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_452=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_452=float4(1.0,fract(in.boneData.yzw));
l9_452.x-=dot(l9_452.yzw,float3(1.0));
}
float4 l9_453=l9_452;
float4 l9_454=l9_453;
int l9_455=int(in.boneData.x);
int l9_456=int(in.boneData.y);
int l9_457=int(in.boneData.z);
int l9_458=int(in.boneData.w);
int l9_459=l9_455;
float3x3 l9_460=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_459].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_459].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_459].normalMatrix[2].xyz));
float3x3 l9_461=l9_460;
float3x3 l9_462=l9_461;
int l9_463=l9_456;
float3x3 l9_464=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_463].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_463].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_463].normalMatrix[2].xyz));
float3x3 l9_465=l9_464;
float3x3 l9_466=l9_465;
int l9_467=l9_457;
float3x3 l9_468=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_467].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_467].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_467].normalMatrix[2].xyz));
float3x3 l9_469=l9_468;
float3x3 l9_470=l9_469;
int l9_471=l9_458;
float3x3 l9_472=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_471].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_471].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_471].normalMatrix[2].xyz));
float3x3 l9_473=l9_472;
float3x3 l9_474=l9_473;
l9_451=((((l9_462*l9_451)*l9_454.x)+((l9_466*l9_451)*l9_454.y))+((l9_470*l9_451)*l9_454.z))+((l9_474*l9_451)*l9_454.w);
}
l9_399.normal=l9_451;
float3 l9_475=l9_399.tangent;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_476=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_476=float4(1.0,fract(in.boneData.yzw));
l9_476.x-=dot(l9_476.yzw,float3(1.0));
}
float4 l9_477=l9_476;
float4 l9_478=l9_477;
int l9_479=int(in.boneData.x);
int l9_480=int(in.boneData.y);
int l9_481=int(in.boneData.z);
int l9_482=int(in.boneData.w);
int l9_483=l9_479;
float3x3 l9_484=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_483].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_483].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_483].normalMatrix[2].xyz));
float3x3 l9_485=l9_484;
float3x3 l9_486=l9_485;
int l9_487=l9_480;
float3x3 l9_488=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_487].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_487].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_487].normalMatrix[2].xyz));
float3x3 l9_489=l9_488;
float3x3 l9_490=l9_489;
int l9_491=l9_481;
float3x3 l9_492=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_491].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_491].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_491].normalMatrix[2].xyz));
float3x3 l9_493=l9_492;
float3x3 l9_494=l9_493;
int l9_495=l9_482;
float3x3 l9_496=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_495].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_495].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_495].normalMatrix[2].xyz));
float3x3 l9_497=l9_496;
float3x3 l9_498=l9_497;
l9_475=((((l9_486*l9_475)*l9_478.x)+((l9_490*l9_475)*l9_478.y))+((l9_494*l9_475)*l9_478.z))+((l9_498*l9_475)*l9_478.w);
}
l9_399.tangent=l9_475;
l9_349=l9_399;
float3 l9_499=(*sc_set2.UserUniforms).voxelization_params_camera_pos;
float2 l9_500=((l9_349.position.xy/float2(l9_349.position.w))*0.5)+float2(0.5);
out.varTex01=float4(l9_500.x,l9_500.y,out.varTex01.z,out.varTex01.w);
l9_349.position=(*sc_set2.UserUniforms).sc_ModelMatrixVoxelization*l9_349.position;
float3 l9_501=l9_349.position.xyz-l9_499;
l9_349.position=float4(l9_501.x,l9_501.y,l9_501.z,l9_349.position.w);
out.varPosAndMotion=float4(l9_349.position.xyz.x,l9_349.position.xyz.y,l9_349.position.xyz.z,out.varPosAndMotion.w);
float3 l9_502=normalize(l9_349.normal);
out.varNormalAndMotion=float4(l9_502.x,l9_502.y,l9_502.z,out.varNormalAndMotion.w);
float l9_503=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.x;
float l9_504=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.y;
float l9_505=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.z;
float l9_506=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.w;
float l9_507=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.x;
float l9_508=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.y;
float l9_509=l9_503;
float l9_510=l9_504;
float l9_511=l9_505;
float l9_512=l9_506;
float l9_513=l9_507;
float l9_514=l9_508;
float4x4 l9_515=float4x4(float4(2.0/(l9_510-l9_509),0.0,0.0,(-(l9_510+l9_509))/(l9_510-l9_509)),float4(0.0,2.0/(l9_512-l9_511),0.0,(-(l9_512+l9_511))/(l9_512-l9_511)),float4(0.0,0.0,(-2.0)/(l9_514-l9_513),(-(l9_514+l9_513))/(l9_514-l9_513)),float4(0.0,0.0,0.0,1.0));
float4x4 l9_516=l9_515;
float4 l9_517=float4(0.0);
float3 l9_518=(l9_516*l9_349.position).xyz;
l9_517=float4(l9_518.x,l9_518.y,l9_518.z,l9_517.w);
l9_517.w=1.0;
out.varScreenPos=l9_517;
float4 l9_519=l9_517*1.0;
float4 l9_520=l9_519;
sc_SetClipPosition(l9_520,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
param_2=l9_349;
}
}
v=param_2;
float3 param_7=out.varPosAndMotion.xyz;
if ((int(sc_MotionVectorsPass_tmp)!=0))
{
float4 l9_521=((*sc_set2.UserUniforms).sc_PrevFrameModelMatrix*(*sc_set2.sc_DrawCallUBO).sc_ModelMatrixInverse)*float4(param_7,1.0);
float3 l9_522=param_7;
float3 l9_523=l9_521.xyz;
if ((int(sc_MotionVectorsPass_tmp)!=0))
{
int l9_524=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_524=0;
}
else
{
l9_524=gl_InstanceIndex%2;
}
int l9_525=l9_524;
float4 l9_526=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_525]*float4(l9_522,1.0);
float2 l9_527=l9_526.xy/float2(l9_526.w);
l9_526=float4(l9_527.x,l9_527.y,l9_526.z,l9_526.w);
int l9_528=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_528=0;
}
else
{
l9_528=gl_InstanceIndex%2;
}
int l9_529=l9_528;
float4 l9_530=(*sc_set1.sc_CameraUBO).sc_PrevFrameViewProjectionMatrixArray[l9_529]*float4(l9_523,1.0);
float2 l9_531=l9_530.xy/float2(l9_530.w);
l9_530=float4(l9_531.x,l9_531.y,l9_530.z,l9_530.w);
float2 l9_532=(l9_526.xy-l9_530.xy)*0.5;
out.varPosAndMotion.w=l9_532.x;
out.varNormalAndMotion.w=l9_532.y;
}
}
if (PreviewInfo.Saved)
{
out.PreviewVertexColor=float4(PreviewInfo.Color.xyz,1.0);
out.PreviewVertexSaved=1.0;
}
return out;
}
} // VERTEX SHADER


namespace SNAP_FS {
struct sc_RayTracingHitPayload
{
float3 viewDirWS;
float3 positionWS;
float3 normalWS;
float4 tangentWS;
float4 color;
float2 uv0;
float2 uv1;
float2 uv2;
float2 uv3;
uint2 id;
};
struct ssGlobals
{
float gTimeElapsed;
float gTimeDelta;
float gTimeElapsedShifted;
float2 Surface_UVCoord0;
float2 Surface_UVCoord1;
float2 gScreenCoord;
};
struct sc_Camera_t
{
float3 position;
float aspect;
float2 clipPlanes;
};
struct sc_CameraUBO_obj
{
float4 sc_Time;
float4 sc_UniformConstants;
float4x4 sc_ViewProjectionMatrixArray[4];
float4x4 sc_ViewProjectionMatrixInverseArray[4];
float4x4 sc_ProjectionMatrixArray[4];
float4x4 sc_ProjectionMatrixInverseArray[4];
float4x4 sc_ViewMatrixArray[4];
float4x4 sc_ViewMatrixInverseArray[4];
float4x4 sc_PrevFrameViewProjectionMatrixArray[4];
float4 sc_CurrentRenderTargetDims;
float4 sc_WindowToViewportTransform;
float4 sc_StereoClipPlanes[2];
sc_Camera_t sc_Camera;
};
struct sc_DrawCallUBO_obj
{
float4x4 sc_ModelMatrix;
float4x4 sc_ModelMatrixInverse;
float3x3 sc_NormalMatrix;
float sc_ShadowDensity;
float4 sc_ShadowColor;
float4x4 sc_ProjectorMatrix;
float4 weights0;
float4 weights1;
int sc_ViewMask;
};
struct sc_RayTracingCasterVertexBuffer_obj
{
float sc_RayTracingCasterVertices[1];
};
struct sc_RayTracingCasterNonAnimatedVertexBuffer_obj
{
float sc_RayTracingCasterNonAnimatedVertices[1];
};
struct sc_RTCasterUBO_obj
{
uint4 sc_RayTracingCasterConfiguration;
uint4 sc_RayTracingCasterOffsetPNTC;
uint4 sc_RayTracingCasterOffsetTexture;
uint4 sc_RayTracingCasterFormatPNTC;
uint4 sc_RayTracingCasterFormatTexture;
};
struct sc_RayTracingCasterIndexBuffer_obj
{
uint sc_RayTracingCasterTriangles[1];
};
struct userUniformsObj
{
float2 sc_TAAJitterOffset;
float4x4 sc_PrevFrameModelMatrix;
float4 voxelization_params_0;
float4 voxelization_params_frustum_lrbt;
float4 voxelization_params_frustum_nf;
float3 voxelization_params_camera_pos;
float4x4 sc_ModelMatrixVoxelization;
float correctedIntensity;
float3x3 intensityTextureTransform;
float4 intensityTextureUvMinMax;
float4 intensityTextureBorderColor;
int PreviewEnabled;
float alphaTestThreshold;
float4 baseColor;
float3x3 baseTexTransform;
float4 baseTexUvMinMax;
float4 baseTexBorderColor;
float2 uv2Scale;
float2 uv2Offset;
float2 uv3Scale;
float2 uv3Offset;
float3x3 opacityTexTransform;
float4 opacityTexUvMinMax;
float4 opacityTexBorderColor;
float opacityMul;
float Port_Speed_N022;
float Port_Speed_N063;
float4 Port_Default_N369;
float Port_Default_N204;
float depthRef;
};
struct ssPreviewInfo
{
float4 Color;
bool Saved;
};
struct sc_Bone_t
{
float4 boneMatrix[3];
float4 normalMatrix[3];
};
struct sc_BonesUBO_obj
{
sc_Bone_t sc_Bones[1];
};
struct sc_Set0
{
const device sc_RayTracingCasterIndexBuffer_obj* sc_RayTracingCasterIndexBuffer [[id(0)]];
const device sc_RayTracingCasterVertexBuffer_obj* sc_RayTracingCasterVertexBuffer [[id(1)]];
const device sc_RayTracingCasterNonAnimatedVertexBuffer_obj* sc_RayTracingCasterNonAnimatedVertexBuffer [[id(2)]];
texture2d<float> baseTex [[id(3)]];
texture2d<float> intensityTexture [[id(4)]];
texture2d<float> opacityTex [[id(5)]];
texture2d<uint> sc_RayTracingHitCasterIdAndBarycentric [[id(16)]];
texture2d<float> sc_RayTracingRayDirection [[id(17)]];
texture2d<float> sc_ScreenTexture [[id(19)]];
sampler baseTexSmpSC [[id(25)]];
sampler intensityTextureSmpSC [[id(26)]];
sampler opacityTexSmpSC [[id(27)]];
sampler sc_RayTracingHitCasterIdAndBarycentricSmpSC [[id(31)]];
sampler sc_RayTracingRayDirectionSmpSC [[id(32)]];
sampler sc_ScreenTextureSmpSC [[id(34)]];
};
struct sc_Set1
{
constant sc_CameraUBO_obj* sc_CameraUBO [[id(1)]];
};
struct sc_Set2
{
constant userUniformsObj* UserUniforms [[id(0)]];
constant sc_DrawCallUBO_obj* sc_DrawCallUBO [[id(3)]];
constant sc_RTCasterUBO_obj* sc_RTCasterUBO [[id(5)]];
constant sc_BonesUBO_obj* sc_BonesUBO [[id(6)]];
};
struct main_frag_out
{
float4 sc_FragData0 [[color(0)]];
};
struct main_frag_in
{
float4 varPosAndMotion [[user(locn0)]];
float4 varNormalAndMotion [[user(locn1)]];
float4 varTex01 [[user(locn3)]];
float4 varScreenPos [[user(locn4)]];
int varStereoViewID [[user(locn8)]];
float varClipDistance [[user(locn9)]];
float4 PreviewVertexColor [[user(locn11)]];
float PreviewVertexSaved [[user(locn12)]];
};
// Implementation of the GLSL mod() function,which is slightly different than Metal fmod()
template<typename Tx,typename Ty>
Tx mod(Tx x,Ty y)
{
return x-y*floor(x/y);
}
sc_RayTracingHitPayload sc_RayTracingEvaluateHitPayload(thread const int2& screenPos,constant sc_DrawCallUBO_obj& sc_DrawCallUBO,const device sc_RayTracingCasterVertexBuffer_obj& sc_RayTracingCasterVertexBuffer,const device sc_RayTracingCasterNonAnimatedVertexBuffer_obj& sc_RayTracingCasterNonAnimatedVertexBuffer,constant sc_RTCasterUBO_obj& sc_RTCasterUBO,const device sc_RayTracingCasterIndexBuffer_obj& sc_RayTracingCasterIndexBuffer,thread texture2d<uint> sc_RayTracingHitCasterIdAndBarycentric,thread sampler sc_RayTracingHitCasterIdAndBarycentricSmpSC,thread texture2d<float> sc_RayTracingRayDirection,thread sampler sc_RayTracingRayDirectionSmpSC)
{
uint4 idAndBarycentric=sc_RayTracingHitCasterIdAndBarycentric.read(uint2(screenPos),0);
sc_RayTracingHitPayload rhp;
rhp.id=idAndBarycentric.xy;
if (rhp.id.x!=(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y&65535u))
{
return rhp;
}
float2 brcVW=float2(as_type<half2>(idAndBarycentric.z|(idAndBarycentric.w<<uint(16))));
float3 brc=float3((1.0-brcVW.x)-brcVW.y,brcVW);
float2 param=sc_RayTracingRayDirection.read(uint2(screenPos),0).xy;
float3 l9_0=float3(param.x,param.y,(1.0-abs(param.x))-abs(param.y));
float l9_1=fast::clamp(-l9_0.z,0.0,1.0);
float l9_2;
if (l9_0.x>=0.0)
{
l9_2=-l9_1;
}
else
{
l9_2=l9_1;
}
float l9_3=l9_2;
float l9_4;
if (l9_0.y>=0.0)
{
l9_4=-l9_1;
}
else
{
l9_4=l9_1;
}
float2 l9_5=l9_0.xy+float2(l9_3,l9_4);
l9_0=float3(l9_5.x,l9_5.y,l9_0.z);
float3 l9_6=normalize(l9_0);
float3 rayDir=l9_6;
rhp.viewDirWS=-rayDir;
uint param_1=rhp.id.y;
uint l9_7=min(param_1,sc_RTCasterUBO.sc_RayTracingCasterConfiguration.z);
uint l9_8=l9_7*6u;
uint l9_9=l9_8&4294967292u;
uint4 l9_10=(uint4(uint2(sc_RayTracingCasterIndexBuffer.sc_RayTracingCasterTriangles[l9_9/4u]),uint2(sc_RayTracingCasterIndexBuffer.sc_RayTracingCasterTriangles[(l9_9/4u)+1u]))&uint4(65535u,4294967295u,65535u,4294967295u))>>uint4(0u,16u,0u,16u);
uint3 l9_11;
if (l9_8==l9_9)
{
l9_11=l9_10.xyz;
}
else
{
l9_11=l9_10.yzw;
}
uint3 l9_12=l9_11;
uint3 i=l9_12;
if (sc_RTCasterUBO.sc_RayTracingCasterConfiguration.x==2u)
{
float3 param_2=brc;
uint3 param_3=i;
uint param_4=0u;
uint3 l9_13=uint3((param_3*uint3(6u))+uint3(param_4));
uint l9_14=l9_13.x;
float3 l9_15=float3(sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_14],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_14+1u],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_14+2u]);
uint l9_16=l9_13.y;
float3 l9_17=float3(sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_16],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_16+1u],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_16+2u]);
uint l9_18=l9_13.z;
float3 l9_19=float3(sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_18],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_18+1u],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_18+2u]);
float3 l9_20=((l9_15*param_2.x)+(l9_17*param_2.y))+(l9_19*param_2.z);
rhp.positionWS=l9_20;
}
else
{
float3 param_5=brc;
uint3 param_6=i;
uint3 l9_21=uint3((param_6.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.x,(param_6.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.x,(param_6.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.x);
float3 l9_22=float3(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.x==5u)
{
uint l9_23=l9_21.x;
float3 l9_24=float3(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_23],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_23+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_23+2u]);
uint l9_25=l9_21.y;
float3 l9_26=float3(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_25],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_25+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_25+2u]);
uint l9_27=l9_21.z;
float3 l9_28=float3(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_27],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_27+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_27+2u]);
l9_22=((l9_24*param_5.x)+(l9_26*param_5.y))+(l9_28*param_5.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.x==6u)
{
uint l9_29=l9_21.x;
float3 l9_30=float3(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_29]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_29+1u]))).x);
uint l9_31=l9_21.y;
float3 l9_32=float3(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_31]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_31+1u]))).x);
uint l9_33=l9_21.z;
float3 l9_34=float3(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_33]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_33+1u]))).x);
l9_22=((l9_30*param_5.x)+(l9_32*param_5.y))+(l9_34*param_5.z);
}
else
{
l9_22=float3(1.0,0.0,0.0);
}
}
float3 l9_35=l9_22;
float3 positionOS=l9_35;
rhp.positionWS=(sc_DrawCallUBO.sc_ModelMatrix*float4(positionOS,1.0)).xyz;
}
if (sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.y>0u)
{
if (sc_RTCasterUBO.sc_RayTracingCasterConfiguration.x==2u)
{
float3 param_7=brc;
uint3 param_8=i;
uint param_9=3u;
uint3 l9_36=uint3((param_8*uint3(6u))+uint3(param_9));
uint l9_37=l9_36.x;
float3 l9_38=float3(sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_37],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_37+1u],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_37+2u]);
uint l9_39=l9_36.y;
float3 l9_40=float3(sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_39],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_39+1u],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_39+2u]);
uint l9_41=l9_36.z;
float3 l9_42=float3(sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_41],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_41+1u],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_41+2u]);
float3 l9_43=((l9_38*param_7.x)+(l9_40*param_7.y))+(l9_42*param_7.z);
rhp.normalWS=l9_43;
}
else
{
float3 param_10=brc;
uint3 param_11=i;
uint3 l9_44=uint3((param_11.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.y,(param_11.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.y,(param_11.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.y);
float3 l9_45=float3(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.y==5u)
{
uint l9_46=l9_44.x;
float3 l9_47=float3(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_46],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_46+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_46+2u]);
uint l9_48=l9_44.y;
float3 l9_49=float3(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_48],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_48+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_48+2u]);
uint l9_50=l9_44.z;
float3 l9_51=float3(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_50],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_50+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_50+2u]);
l9_45=((l9_47*param_10.x)+(l9_49*param_10.y))+(l9_51*param_10.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.y==6u)
{
uint l9_52=l9_44.x;
float3 l9_53=float3(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_52]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_52+1u]))).x);
uint l9_54=l9_44.y;
float3 l9_55=float3(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_54]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_54+1u]))).x);
uint l9_56=l9_44.z;
float3 l9_57=float3(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_56]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_56+1u]))).x);
l9_45=((l9_53*param_10.x)+(l9_55*param_10.y))+(l9_57*param_10.z);
}
else
{
l9_45=float3(1.0,0.0,0.0);
}
}
float3 l9_58=l9_45;
float3 normalOS=l9_58;
rhp.normalWS=normalize(sc_DrawCallUBO.sc_NormalMatrix*normalOS);
}
}
else
{
rhp.normalWS=float3(1.0,0.0,0.0);
}
bool l9_59=!(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.x==2u);
bool l9_60;
if (l9_59)
{
l9_60=sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.z>0u;
}
else
{
l9_60=l9_59;
}
if (l9_60)
{
float3 param_12=brc;
uint3 param_13=i;
uint3 l9_61=uint3((param_13.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.z,(param_13.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.z,(param_13.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.z);
float4 l9_62=float4(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.z==5u)
{
uint l9_63=l9_61.x;
float4 l9_64=float4(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_63],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_63+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_63+2u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_63+3u]);
uint l9_65=l9_61.y;
float4 l9_66=float4(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_65],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_65+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_65+2u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_65+3u]);
uint l9_67=l9_61.z;
float4 l9_68=float4(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_67],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_67+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_67+2u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_67+3u]);
l9_62=((l9_64*param_12.x)+(l9_66*param_12.y))+(l9_68*param_12.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.z==6u)
{
uint l9_69=l9_61.x;
float4 l9_70=float4(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_69]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_69+1u]))));
uint l9_71=l9_61.y;
float4 l9_72=float4(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_71]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_71+1u]))));
uint l9_73=l9_61.z;
float4 l9_74=float4(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_73]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_73+1u]))));
l9_62=((l9_70*param_12.x)+(l9_72*param_12.y))+(l9_74*param_12.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.z==2u)
{
uint l9_75=l9_61.x;
uint l9_76=as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_75]);
uint l9_77=l9_76&255u;
uint l9_78=(l9_76>>uint(8))&255u;
uint l9_79=(l9_76>>uint(16))&255u;
uint l9_80=(l9_76>>uint(24))&255u;
float4 l9_81=float4(float(l9_77),float(l9_78),float(l9_79),float(l9_80))/float4(255.0);
uint l9_82=l9_61.y;
uint l9_83=as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_82]);
uint l9_84=l9_83&255u;
uint l9_85=(l9_83>>uint(8))&255u;
uint l9_86=(l9_83>>uint(16))&255u;
uint l9_87=(l9_83>>uint(24))&255u;
float4 l9_88=float4(float(l9_84),float(l9_85),float(l9_86),float(l9_87))/float4(255.0);
uint l9_89=l9_61.z;
uint l9_90=as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_89]);
uint l9_91=l9_90&255u;
uint l9_92=(l9_90>>uint(8))&255u;
uint l9_93=(l9_90>>uint(16))&255u;
uint l9_94=(l9_90>>uint(24))&255u;
float4 l9_95=float4(float(l9_91),float(l9_92),float(l9_93),float(l9_94))/float4(255.0);
l9_62=((l9_81*param_12.x)+(l9_88*param_12.y))+(l9_95*param_12.z);
}
else
{
l9_62=float4(1.0,0.0,0.0,0.0);
}
}
}
float4 l9_96=l9_62;
float4 tangentOS=l9_96;
float3 tangentWS=normalize(sc_DrawCallUBO.sc_NormalMatrix*tangentOS.xyz);
rhp.tangentWS=float4(tangentWS,tangentOS.w);
}
else
{
rhp.tangentWS=float4(1.0,0.0,0.0,1.0);
}
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.w>0u)
{
float3 param_14=brc;
uint3 param_15=i;
uint3 l9_97=uint3((param_15.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.w,(param_15.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.w,(param_15.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.w);
float4 l9_98=float4(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.w==5u)
{
uint l9_99=l9_97.x;
float4 l9_100=float4(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_99],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_99+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_99+2u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_99+3u]);
uint l9_101=l9_97.y;
float4 l9_102=float4(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_101],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_101+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_101+2u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_101+3u]);
uint l9_103=l9_97.z;
float4 l9_104=float4(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_103],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_103+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_103+2u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_103+3u]);
l9_98=((l9_100*param_14.x)+(l9_102*param_14.y))+(l9_104*param_14.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.w==6u)
{
uint l9_105=l9_97.x;
float4 l9_106=float4(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_105]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_105+1u]))));
uint l9_107=l9_97.y;
float4 l9_108=float4(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_107]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_107+1u]))));
uint l9_109=l9_97.z;
float4 l9_110=float4(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_109]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_109+1u]))));
l9_98=((l9_106*param_14.x)+(l9_108*param_14.y))+(l9_110*param_14.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.w==2u)
{
uint l9_111=l9_97.x;
uint l9_112=as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_111]);
uint l9_113=l9_112&255u;
uint l9_114=(l9_112>>uint(8))&255u;
uint l9_115=(l9_112>>uint(16))&255u;
uint l9_116=(l9_112>>uint(24))&255u;
float4 l9_117=float4(float(l9_113),float(l9_114),float(l9_115),float(l9_116))/float4(255.0);
uint l9_118=l9_97.y;
uint l9_119=as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_118]);
uint l9_120=l9_119&255u;
uint l9_121=(l9_119>>uint(8))&255u;
uint l9_122=(l9_119>>uint(16))&255u;
uint l9_123=(l9_119>>uint(24))&255u;
float4 l9_124=float4(float(l9_120),float(l9_121),float(l9_122),float(l9_123))/float4(255.0);
uint l9_125=l9_97.z;
uint l9_126=as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_125]);
uint l9_127=l9_126&255u;
uint l9_128=(l9_126>>uint(8))&255u;
uint l9_129=(l9_126>>uint(16))&255u;
uint l9_130=(l9_126>>uint(24))&255u;
float4 l9_131=float4(float(l9_127),float(l9_128),float(l9_129),float(l9_130))/float4(255.0);
l9_98=((l9_117*param_14.x)+(l9_124*param_14.y))+(l9_131*param_14.z);
}
else
{
l9_98=float4(1.0,0.0,0.0,0.0);
}
}
}
float4 l9_132=l9_98;
rhp.color=l9_132;
}
float2 dummyRedBlack=float2(dot(brc,float3(uint3(1u)-(i%uint3(2u)))),0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.x>0u)
{
float3 param_16=brc;
uint3 param_17=i;
uint3 l9_133=uint3((param_17.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.x,(param_17.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.x,(param_17.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.x);
float2 l9_134=float2(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.x==5u)
{
uint l9_135=l9_133.x;
float2 l9_136=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_135],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_135+1u]);
uint l9_137=l9_133.y;
float2 l9_138=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_137],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_137+1u]);
uint l9_139=l9_133.z;
float2 l9_140=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_139],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_139+1u]);
l9_134=((l9_136*param_16.x)+(l9_138*param_16.y))+(l9_140*param_16.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.x==6u)
{
uint l9_141=l9_133.x;
float2 l9_142=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_141])));
uint l9_143=l9_133.y;
float2 l9_144=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_143])));
uint l9_145=l9_133.z;
float2 l9_146=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_145])));
l9_134=((l9_142*param_16.x)+(l9_144*param_16.y))+(l9_146*param_16.z);
}
else
{
l9_134=float2(1.0,0.0);
}
}
float2 l9_147=l9_134;
rhp.uv0=l9_147;
}
else
{
rhp.uv0=dummyRedBlack;
}
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.y>0u)
{
float3 param_18=brc;
uint3 param_19=i;
uint3 l9_148=uint3((param_19.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.y,(param_19.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.y,(param_19.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.y);
float2 l9_149=float2(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.y==5u)
{
uint l9_150=l9_148.x;
float2 l9_151=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_150],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_150+1u]);
uint l9_152=l9_148.y;
float2 l9_153=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_152],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_152+1u]);
uint l9_154=l9_148.z;
float2 l9_155=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_154],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_154+1u]);
l9_149=((l9_151*param_18.x)+(l9_153*param_18.y))+(l9_155*param_18.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.y==6u)
{
uint l9_156=l9_148.x;
float2 l9_157=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_156])));
uint l9_158=l9_148.y;
float2 l9_159=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_158])));
uint l9_160=l9_148.z;
float2 l9_161=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_160])));
l9_149=((l9_157*param_18.x)+(l9_159*param_18.y))+(l9_161*param_18.z);
}
else
{
l9_149=float2(1.0,0.0);
}
}
float2 l9_162=l9_149;
rhp.uv1=l9_162;
}
else
{
rhp.uv1=dummyRedBlack;
}
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.z>0u)
{
float3 param_20=brc;
uint3 param_21=i;
uint3 l9_163=uint3((param_21.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.z,(param_21.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.z,(param_21.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.z);
float2 l9_164=float2(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.z==5u)
{
uint l9_165=l9_163.x;
float2 l9_166=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_165],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_165+1u]);
uint l9_167=l9_163.y;
float2 l9_168=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_167],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_167+1u]);
uint l9_169=l9_163.z;
float2 l9_170=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_169],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_169+1u]);
l9_164=((l9_166*param_20.x)+(l9_168*param_20.y))+(l9_170*param_20.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.z==6u)
{
uint l9_171=l9_163.x;
float2 l9_172=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_171])));
uint l9_173=l9_163.y;
float2 l9_174=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_173])));
uint l9_175=l9_163.z;
float2 l9_176=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_175])));
l9_164=((l9_172*param_20.x)+(l9_174*param_20.y))+(l9_176*param_20.z);
}
else
{
l9_164=float2(1.0,0.0);
}
}
float2 l9_177=l9_164;
rhp.uv2=l9_177;
}
else
{
rhp.uv2=dummyRedBlack;
}
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.w>0u)
{
float3 param_22=brc;
uint3 param_23=i;
uint3 l9_178=uint3((param_23.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.w,(param_23.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.w,(param_23.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.w);
float2 l9_179=float2(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.w==5u)
{
uint l9_180=l9_178.x;
float2 l9_181=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_180],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_180+1u]);
uint l9_182=l9_178.y;
float2 l9_183=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_182],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_182+1u]);
uint l9_184=l9_178.z;
float2 l9_185=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_184],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_184+1u]);
l9_179=((l9_181*param_22.x)+(l9_183*param_22.y))+(l9_185*param_22.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.w==6u)
{
uint l9_186=l9_178.x;
float2 l9_187=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_186])));
uint l9_188=l9_178.y;
float2 l9_189=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_188])));
uint l9_190=l9_178.z;
float2 l9_191=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_190])));
l9_179=((l9_187*param_22.x)+(l9_189*param_22.y))+(l9_191*param_22.z);
}
else
{
l9_179=float2(1.0,0.0);
}
}
float2 l9_192=l9_179;
rhp.uv3=l9_192;
}
else
{
rhp.uv3=dummyRedBlack;
}
return rhp;
}
float4 sc_ApplyShadingRateSimulation(thread const float4& col,thread float4& gl_FragCoord)
{
if (sc_SimulatedShadingRate_tmp==0)
{
return col;
}
float2 block=float2(float(1<<(sc_SimulatedShadingRate_tmp/3)),float(1<<(sc_SimulatedShadingRate_tmp%3)));
float4 l9_0=gl_FragCoord;
float2 p=floor(l9_0.xy);
float2 m=mod(p,float2(2.0))*step(float2(2.0),block);
float4 row=col-(dfdx(col)*m.x);
float4 anchor=row-(dfdy(row)*m.y);
if (block.x>2.0)
{
float2 target=floor(p/block)*block;
int lane=-1;
uint i=0u;
for (int snapLoopIndex=0; snapLoopIndex==0; snapLoopIndex+=0)
{
if (i<32u)
{
float2 lanePos=simd_shuffle(p+float2(1.0),i)-float2(1.0);
if ((lane<0)&&all(lanePos==target))
{
lane=int(i);
}
i++;
continue;
}
else
{
break;
}
}
float4 far=simd_shuffle(anchor,uint(max(lane,0)));
bool4 l9_1=bool4(lane>=0);
anchor=float4(l9_1.x ? far.x : anchor.x,l9_1.y ? far.y : anchor.y,l9_1.z ? far.z : anchor.z,l9_1.w ? far.w : anchor.w);
}
return anchor;
}
float transformSingleColor(thread const float& original,thread const float& intMap,thread const float& target)
{
if (((sc_SoftwareBlendMode_tmp==40)||(sc_SoftwareBlendMode_tmp==43))||(sc_SoftwareBlendMode_tmp==44))
{
return original/pow(1.0-target,intMap);
}
else
{
if (sc_SoftwareBlendMode_tmp==41)
{
return original/(1.0-target);
}
else
{
if (sc_SoftwareBlendMode_tmp==42)
{
return original/pow(1.0-target,2.0-(2.0*original));
}
}
}
return 0.0;
}
float3 transformColor(thread const float& yValue,thread const float3& original,thread const float3& target,thread const float& weight,thread const float& intMap)
{
if (sc_SoftwareBlendMode_tmp==45)
{
float3 param=original;
float3 l9_0=param;
float4 l9_1;
if (l9_0.y<l9_0.z)
{
l9_1=float4(l9_0.zy,-1.0,0.66666669);
}
else
{
l9_1=float4(l9_0.yz,0.0,-0.33333334);
}
float4 l9_2=l9_1;
float4 l9_3;
if (l9_0.x<l9_2.x)
{
l9_3=float4(l9_2.xyw,l9_0.x);
}
else
{
l9_3=float4(l9_0.x,l9_2.yzx);
}
float4 l9_4=l9_3;
float l9_5=l9_4.x-fast::min(l9_4.w,l9_4.y);
float l9_6=abs(((l9_4.w-l9_4.y)/((6.0*l9_5)+1e-07))+l9_4.z);
float l9_7=l9_4.x;
float3 l9_8=float3(l9_6,l9_5,l9_7);
float3 l9_9=l9_8;
float l9_10=l9_9.z-(l9_9.y*0.5);
float l9_11=l9_9.y/((1.0-abs((2.0*l9_10)-1.0))+1e-07);
float3 l9_12=float3(l9_9.x,l9_11,l9_10);
float3 hslOrig=l9_12;
float3 res=float3(0.0);
res.x=target.x;
res.y=target.y;
res.z=hslOrig.z;
float3 param_1=res;
float l9_13=param_1.x;
float l9_14=abs((6.0*l9_13)-3.0)-1.0;
float l9_15=2.0-abs((6.0*l9_13)-2.0);
float l9_16=2.0-abs((6.0*l9_13)-4.0);
float3 l9_17=fast::clamp(float3(l9_14,l9_15,l9_16),float3(0.0),float3(1.0));
float3 l9_18=l9_17;
float l9_19=(1.0-abs((2.0*param_1.z)-1.0))*param_1.y;
l9_18=((l9_18-float3(0.5))*l9_19)+float3(param_1.z);
float3 l9_20=l9_18;
res=l9_20;
float3 resColor=mix(original,res,float3(weight));
return resColor;
}
else
{
float3 tmpColor=float3(0.0);
float param_2=yValue;
float param_3=intMap;
float param_4=target.x;
tmpColor.x=transformSingleColor(param_2,param_3,param_4);
float param_5=yValue;
float param_6=intMap;
float param_7=target.y;
tmpColor.y=transformSingleColor(param_5,param_6,param_7);
float param_8=yValue;
float param_9=intMap;
float param_10=target.z;
tmpColor.z=transformSingleColor(param_8,param_9,param_10);
tmpColor=fast::clamp(tmpColor,float3(0.0),float3(1.0));
float3 resColor_1=mix(original,tmpColor,float3(weight));
return resColor_1;
}
}
float3 definedBlend(thread const float3& a,thread const float3& b,thread int& varStereoViewID,constant userUniformsObj& UserUniforms,thread texture2d<float> intensityTexture,thread sampler intensityTextureSmpSC)
{
if (sc_SoftwareBlendMode_tmp==19)
{
return fast::max(a,b);
}
else
{
if (sc_SoftwareBlendMode_tmp==17)
{
return fast::min(a,b);
}
else
{
if (sc_SoftwareBlendMode_tmp==35)
{
return (a+b)*0.5;
}
else
{
if (sc_SoftwareBlendMode_tmp==30)
{
return fast::max((a+b)-float3(1.0),float3(0.0));
}
else
{
if (sc_SoftwareBlendMode_tmp==28)
{
return abs(a-b);
}
else
{
if (sc_SoftwareBlendMode_tmp==36)
{
return float3(1.0)-abs((float3(1.0)-a)-b);
}
else
{
if (sc_SoftwareBlendMode_tmp==29)
{
return (a+b)-((a*2.0)*b);
}
else
{
if (sc_SoftwareBlendMode_tmp==21)
{
float l9_0;
if (a.x<0.5)
{
l9_0=(2.0*a.x)*b.x;
}
else
{
l9_0=1.0-((2.0*(1.0-a.x))*(1.0-b.x));
}
float l9_1=l9_0;
float l9_2;
if (a.y<0.5)
{
l9_2=(2.0*a.y)*b.y;
}
else
{
l9_2=1.0-((2.0*(1.0-a.y))*(1.0-b.y));
}
float l9_3=l9_2;
float l9_4;
if (a.z<0.5)
{
l9_4=(2.0*a.z)*b.z;
}
else
{
l9_4=1.0-((2.0*(1.0-a.z))*(1.0-b.z));
}
return float3(l9_1,l9_3,l9_4);
}
else
{
if (sc_SoftwareBlendMode_tmp==22)
{
return (((float3(1.0)-(b*2.0))*a)*a)+((a*2.0)*b);
}
else
{
if (sc_SoftwareBlendMode_tmp==23)
{
float l9_5;
if (b.x<0.5)
{
l9_5=(2.0*b.x)*a.x;
}
else
{
l9_5=1.0-((2.0*(1.0-b.x))*(1.0-a.x));
}
float l9_6=l9_5;
float l9_7;
if (b.y<0.5)
{
l9_7=(2.0*b.y)*a.y;
}
else
{
l9_7=1.0-((2.0*(1.0-b.y))*(1.0-a.y));
}
float l9_8=l9_7;
float l9_9;
if (b.z<0.5)
{
l9_9=(2.0*b.z)*a.z;
}
else
{
l9_9=1.0-((2.0*(1.0-b.z))*(1.0-a.z));
}
return float3(l9_6,l9_8,l9_9);
}
else
{
if (sc_SoftwareBlendMode_tmp==20)
{
float l9_10;
if (b.x==1.0)
{
l9_10=b.x;
}
else
{
l9_10=fast::min(a.x/(1.0-b.x),1.0);
}
float l9_11=l9_10;
float l9_12;
if (b.y==1.0)
{
l9_12=b.y;
}
else
{
l9_12=fast::min(a.y/(1.0-b.y),1.0);
}
float l9_13=l9_12;
float l9_14;
if (b.z==1.0)
{
l9_14=b.z;
}
else
{
l9_14=fast::min(a.z/(1.0-b.z),1.0);
}
return float3(l9_11,l9_13,l9_14);
}
else
{
if (sc_SoftwareBlendMode_tmp==18)
{
float l9_15;
if (b.x==0.0)
{
l9_15=b.x;
}
else
{
l9_15=fast::max(1.0-((1.0-a.x)/b.x),0.0);
}
float l9_16=l9_15;
float l9_17;
if (b.y==0.0)
{
l9_17=b.y;
}
else
{
l9_17=fast::max(1.0-((1.0-a.y)/b.y),0.0);
}
float l9_18=l9_17;
float l9_19;
if (b.z==0.0)
{
l9_19=b.z;
}
else
{
l9_19=fast::max(1.0-((1.0-a.z)/b.z),0.0);
}
return float3(l9_16,l9_18,l9_19);
}
else
{
if (sc_SoftwareBlendMode_tmp==25)
{
float l9_20;
if (b.x<0.5)
{
l9_20=fast::max((a.x+(2.0*b.x))-1.0,0.0);
}
else
{
l9_20=fast::min(a.x+(2.0*(b.x-0.5)),1.0);
}
float l9_21=l9_20;
float l9_22;
if (b.y<0.5)
{
l9_22=fast::max((a.y+(2.0*b.y))-1.0,0.0);
}
else
{
l9_22=fast::min(a.y+(2.0*(b.y-0.5)),1.0);
}
float l9_23=l9_22;
float l9_24;
if (b.z<0.5)
{
l9_24=fast::max((a.z+(2.0*b.z))-1.0,0.0);
}
else
{
l9_24=fast::min(a.z+(2.0*(b.z-0.5)),1.0);
}
return float3(l9_21,l9_23,l9_24);
}
else
{
if (sc_SoftwareBlendMode_tmp==24)
{
float l9_25;
if (b.x<0.5)
{
float l9_26;
if ((2.0*b.x)==0.0)
{
l9_26=2.0*b.x;
}
else
{
l9_26=fast::max(1.0-((1.0-a.x)/(2.0*b.x)),0.0);
}
l9_25=l9_26;
}
else
{
float l9_27;
if ((2.0*(b.x-0.5))==1.0)
{
l9_27=2.0*(b.x-0.5);
}
else
{
l9_27=fast::min(a.x/(1.0-(2.0*(b.x-0.5))),1.0);
}
l9_25=l9_27;
}
float l9_28=l9_25;
float l9_29;
if (b.y<0.5)
{
float l9_30;
if ((2.0*b.y)==0.0)
{
l9_30=2.0*b.y;
}
else
{
l9_30=fast::max(1.0-((1.0-a.y)/(2.0*b.y)),0.0);
}
l9_29=l9_30;
}
else
{
float l9_31;
if ((2.0*(b.y-0.5))==1.0)
{
l9_31=2.0*(b.y-0.5);
}
else
{
l9_31=fast::min(a.y/(1.0-(2.0*(b.y-0.5))),1.0);
}
l9_29=l9_31;
}
float l9_32=l9_29;
float l9_33;
if (b.z<0.5)
{
float l9_34;
if ((2.0*b.z)==0.0)
{
l9_34=2.0*b.z;
}
else
{
l9_34=fast::max(1.0-((1.0-a.z)/(2.0*b.z)),0.0);
}
l9_33=l9_34;
}
else
{
float l9_35;
if ((2.0*(b.z-0.5))==1.0)
{
l9_35=2.0*(b.z-0.5);
}
else
{
l9_35=fast::min(a.z/(1.0-(2.0*(b.z-0.5))),1.0);
}
l9_33=l9_35;
}
return float3(l9_28,l9_32,l9_33);
}
else
{
if (sc_SoftwareBlendMode_tmp==26)
{
float l9_36;
if (b.x<0.5)
{
l9_36=fast::min(a.x,2.0*b.x);
}
else
{
l9_36=fast::max(a.x,2.0*(b.x-0.5));
}
float l9_37=l9_36;
float l9_38;
if (b.y<0.5)
{
l9_38=fast::min(a.y,2.0*b.y);
}
else
{
l9_38=fast::max(a.y,2.0*(b.y-0.5));
}
float l9_39=l9_38;
float l9_40;
if (b.z<0.5)
{
l9_40=fast::min(a.z,2.0*b.z);
}
else
{
l9_40=fast::max(a.z,2.0*(b.z-0.5));
}
return float3(l9_37,l9_39,l9_40);
}
else
{
if (sc_SoftwareBlendMode_tmp==27)
{
float l9_41;
if (b.x<0.5)
{
float l9_42;
if ((2.0*b.x)==0.0)
{
l9_42=2.0*b.x;
}
else
{
l9_42=fast::max(1.0-((1.0-a.x)/(2.0*b.x)),0.0);
}
l9_41=l9_42;
}
else
{
float l9_43;
if ((2.0*(b.x-0.5))==1.0)
{
l9_43=2.0*(b.x-0.5);
}
else
{
l9_43=fast::min(a.x/(1.0-(2.0*(b.x-0.5))),1.0);
}
l9_41=l9_43;
}
float l9_44=l9_41;
float l9_45;
if (b.y<0.5)
{
float l9_46;
if ((2.0*b.y)==0.0)
{
l9_46=2.0*b.y;
}
else
{
l9_46=fast::max(1.0-((1.0-a.y)/(2.0*b.y)),0.0);
}
l9_45=l9_46;
}
else
{
float l9_47;
if ((2.0*(b.y-0.5))==1.0)
{
l9_47=2.0*(b.y-0.5);
}
else
{
l9_47=fast::min(a.y/(1.0-(2.0*(b.y-0.5))),1.0);
}
l9_45=l9_47;
}
float l9_48=l9_45;
float l9_49;
if (b.z<0.5)
{
float l9_50;
if ((2.0*b.z)==0.0)
{
l9_50=2.0*b.z;
}
else
{
l9_50=fast::max(1.0-((1.0-a.z)/(2.0*b.z)),0.0);
}
l9_49=l9_50;
}
else
{
float l9_51;
if ((2.0*(b.z-0.5))==1.0)
{
l9_51=2.0*(b.z-0.5);
}
else
{
l9_51=fast::min(a.z/(1.0-(2.0*(b.z-0.5))),1.0);
}
l9_49=l9_51;
}
return float3((l9_44<0.5) ? 0.0 : 1.0,(l9_48<0.5) ? 0.0 : 1.0,(l9_49<0.5) ? 0.0 : 1.0);
}
else
{
if (sc_SoftwareBlendMode_tmp==37)
{
float l9_52;
if (b.x==1.0)
{
l9_52=b.x;
}
else
{
l9_52=fast::min((a.x*a.x)/(1.0-b.x),1.0);
}
float l9_53=l9_52;
float l9_54;
if (b.y==1.0)
{
l9_54=b.y;
}
else
{
l9_54=fast::min((a.y*a.y)/(1.0-b.y),1.0);
}
float l9_55=l9_54;
float l9_56;
if (b.z==1.0)
{
l9_56=b.z;
}
else
{
l9_56=fast::min((a.z*a.z)/(1.0-b.z),1.0);
}
return float3(l9_53,l9_55,l9_56);
}
else
{
if (sc_SoftwareBlendMode_tmp==38)
{
float l9_57;
if (a.x==1.0)
{
l9_57=a.x;
}
else
{
l9_57=fast::min((b.x*b.x)/(1.0-a.x),1.0);
}
float l9_58=l9_57;
float l9_59;
if (a.y==1.0)
{
l9_59=a.y;
}
else
{
l9_59=fast::min((b.y*b.y)/(1.0-a.y),1.0);
}
float l9_60=l9_59;
float l9_61;
if (a.z==1.0)
{
l9_61=a.z;
}
else
{
l9_61=fast::min((b.z*b.z)/(1.0-a.z),1.0);
}
return float3(l9_58,l9_60,l9_61);
}
else
{
if (sc_SoftwareBlendMode_tmp==39)
{
return (fast::min(a,b)-fast::max(a,b))+float3(1.0);
}
else
{
if (sc_SoftwareBlendMode_tmp==31)
{
float3 param=a;
float3 param_1=b;
float3 l9_62=param;
float3 l9_63=l9_62;
float4 l9_64;
if (l9_63.y<l9_63.z)
{
l9_64=float4(l9_63.zy,-1.0,0.66666669);
}
else
{
l9_64=float4(l9_63.yz,0.0,-0.33333334);
}
float4 l9_65=l9_64;
float4 l9_66;
if (l9_63.x<l9_65.x)
{
l9_66=float4(l9_65.xyw,l9_63.x);
}
else
{
l9_66=float4(l9_63.x,l9_65.yzx);
}
float4 l9_67=l9_66;
float l9_68=l9_67.x-fast::min(l9_67.w,l9_67.y);
float l9_69=abs(((l9_67.w-l9_67.y)/((6.0*l9_68)+1e-07))+l9_67.z);
float l9_70=l9_67.x;
float3 l9_71=float3(l9_69,l9_68,l9_70);
float3 l9_72=l9_71;
float l9_73=l9_72.z-(l9_72.y*0.5);
float l9_74=l9_72.y/((1.0-abs((2.0*l9_73)-1.0))+1e-07);
float3 l9_75=float3(l9_72.x,l9_74,l9_73);
float3 l9_76=l9_75;
float3 l9_77=param_1;
float3 l9_78=l9_77;
float4 l9_79;
if (l9_78.y<l9_78.z)
{
l9_79=float4(l9_78.zy,-1.0,0.66666669);
}
else
{
l9_79=float4(l9_78.yz,0.0,-0.33333334);
}
float4 l9_80=l9_79;
float4 l9_81;
if (l9_78.x<l9_80.x)
{
l9_81=float4(l9_80.xyw,l9_78.x);
}
else
{
l9_81=float4(l9_78.x,l9_80.yzx);
}
float4 l9_82=l9_81;
float l9_83=l9_82.x-fast::min(l9_82.w,l9_82.y);
float l9_84=abs(((l9_82.w-l9_82.y)/((6.0*l9_83)+1e-07))+l9_82.z);
float l9_85=l9_82.x;
float3 l9_86=float3(l9_84,l9_83,l9_85);
float3 l9_87=l9_86;
float l9_88=l9_87.z-(l9_87.y*0.5);
float l9_89=l9_87.y/((1.0-abs((2.0*l9_88)-1.0))+1e-07);
float3 l9_90=float3(l9_87.x,l9_89,l9_88);
float3 l9_91=float3(l9_90.x,l9_76.y,l9_76.z);
float l9_92=l9_91.x;
float l9_93=abs((6.0*l9_92)-3.0)-1.0;
float l9_94=2.0-abs((6.0*l9_92)-2.0);
float l9_95=2.0-abs((6.0*l9_92)-4.0);
float3 l9_96=fast::clamp(float3(l9_93,l9_94,l9_95),float3(0.0),float3(1.0));
float3 l9_97=l9_96;
float l9_98=(1.0-abs((2.0*l9_91.z)-1.0))*l9_91.y;
l9_97=((l9_97-float3(0.5))*l9_98)+float3(l9_91.z);
float3 l9_99=l9_97;
float3 l9_100=l9_99;
return l9_100;
}
else
{
if (sc_SoftwareBlendMode_tmp==32)
{
float3 param_2=a;
float3 param_3=b;
float3 l9_101=param_2;
float3 l9_102=l9_101;
float4 l9_103;
if (l9_102.y<l9_102.z)
{
l9_103=float4(l9_102.zy,-1.0,0.66666669);
}
else
{
l9_103=float4(l9_102.yz,0.0,-0.33333334);
}
float4 l9_104=l9_103;
float4 l9_105;
if (l9_102.x<l9_104.x)
{
l9_105=float4(l9_104.xyw,l9_102.x);
}
else
{
l9_105=float4(l9_102.x,l9_104.yzx);
}
float4 l9_106=l9_105;
float l9_107=l9_106.x-fast::min(l9_106.w,l9_106.y);
float l9_108=abs(((l9_106.w-l9_106.y)/((6.0*l9_107)+1e-07))+l9_106.z);
float l9_109=l9_106.x;
float3 l9_110=float3(l9_108,l9_107,l9_109);
float3 l9_111=l9_110;
float l9_112=l9_111.z-(l9_111.y*0.5);
float l9_113=l9_111.y/((1.0-abs((2.0*l9_112)-1.0))+1e-07);
float3 l9_114=float3(l9_111.x,l9_113,l9_112);
float3 l9_115=l9_114;
float l9_116=l9_115.x;
float3 l9_117=param_3;
float3 l9_118=l9_117;
float4 l9_119;
if (l9_118.y<l9_118.z)
{
l9_119=float4(l9_118.zy,-1.0,0.66666669);
}
else
{
l9_119=float4(l9_118.yz,0.0,-0.33333334);
}
float4 l9_120=l9_119;
float4 l9_121;
if (l9_118.x<l9_120.x)
{
l9_121=float4(l9_120.xyw,l9_118.x);
}
else
{
l9_121=float4(l9_118.x,l9_120.yzx);
}
float4 l9_122=l9_121;
float l9_123=l9_122.x-fast::min(l9_122.w,l9_122.y);
float l9_124=abs(((l9_122.w-l9_122.y)/((6.0*l9_123)+1e-07))+l9_122.z);
float l9_125=l9_122.x;
float3 l9_126=float3(l9_124,l9_123,l9_125);
float3 l9_127=l9_126;
float l9_128=l9_127.z-(l9_127.y*0.5);
float l9_129=l9_127.y/((1.0-abs((2.0*l9_128)-1.0))+1e-07);
float3 l9_130=float3(l9_127.x,l9_129,l9_128);
float3 l9_131=float3(l9_116,l9_130.y,l9_115.z);
float l9_132=l9_131.x;
float l9_133=abs((6.0*l9_132)-3.0)-1.0;
float l9_134=2.0-abs((6.0*l9_132)-2.0);
float l9_135=2.0-abs((6.0*l9_132)-4.0);
float3 l9_136=fast::clamp(float3(l9_133,l9_134,l9_135),float3(0.0),float3(1.0));
float3 l9_137=l9_136;
float l9_138=(1.0-abs((2.0*l9_131.z)-1.0))*l9_131.y;
l9_137=((l9_137-float3(0.5))*l9_138)+float3(l9_131.z);
float3 l9_139=l9_137;
float3 l9_140=l9_139;
return l9_140;
}
else
{
if (sc_SoftwareBlendMode_tmp==33)
{
float3 param_4=a;
float3 param_5=b;
float3 l9_141=param_5;
float3 l9_142=l9_141;
float4 l9_143;
if (l9_142.y<l9_142.z)
{
l9_143=float4(l9_142.zy,-1.0,0.66666669);
}
else
{
l9_143=float4(l9_142.yz,0.0,-0.33333334);
}
float4 l9_144=l9_143;
float4 l9_145;
if (l9_142.x<l9_144.x)
{
l9_145=float4(l9_144.xyw,l9_142.x);
}
else
{
l9_145=float4(l9_142.x,l9_144.yzx);
}
float4 l9_146=l9_145;
float l9_147=l9_146.x-fast::min(l9_146.w,l9_146.y);
float l9_148=abs(((l9_146.w-l9_146.y)/((6.0*l9_147)+1e-07))+l9_146.z);
float l9_149=l9_146.x;
float3 l9_150=float3(l9_148,l9_147,l9_149);
float3 l9_151=l9_150;
float l9_152=l9_151.z-(l9_151.y*0.5);
float l9_153=l9_151.y/((1.0-abs((2.0*l9_152)-1.0))+1e-07);
float3 l9_154=float3(l9_151.x,l9_153,l9_152);
float3 l9_155=l9_154;
float l9_156=l9_155.x;
float l9_157=l9_155.y;
float3 l9_158=param_4;
float3 l9_159=l9_158;
float4 l9_160;
if (l9_159.y<l9_159.z)
{
l9_160=float4(l9_159.zy,-1.0,0.66666669);
}
else
{
l9_160=float4(l9_159.yz,0.0,-0.33333334);
}
float4 l9_161=l9_160;
float4 l9_162;
if (l9_159.x<l9_161.x)
{
l9_162=float4(l9_161.xyw,l9_159.x);
}
else
{
l9_162=float4(l9_159.x,l9_161.yzx);
}
float4 l9_163=l9_162;
float l9_164=l9_163.x-fast::min(l9_163.w,l9_163.y);
float l9_165=abs(((l9_163.w-l9_163.y)/((6.0*l9_164)+1e-07))+l9_163.z);
float l9_166=l9_163.x;
float3 l9_167=float3(l9_165,l9_164,l9_166);
float3 l9_168=l9_167;
float l9_169=l9_168.z-(l9_168.y*0.5);
float l9_170=l9_168.y/((1.0-abs((2.0*l9_169)-1.0))+1e-07);
float3 l9_171=float3(l9_168.x,l9_170,l9_169);
float3 l9_172=float3(l9_156,l9_157,l9_171.z);
float l9_173=l9_172.x;
float l9_174=abs((6.0*l9_173)-3.0)-1.0;
float l9_175=2.0-abs((6.0*l9_173)-2.0);
float l9_176=2.0-abs((6.0*l9_173)-4.0);
float3 l9_177=fast::clamp(float3(l9_174,l9_175,l9_176),float3(0.0),float3(1.0));
float3 l9_178=l9_177;
float l9_179=(1.0-abs((2.0*l9_172.z)-1.0))*l9_172.y;
l9_178=((l9_178-float3(0.5))*l9_179)+float3(l9_172.z);
float3 l9_180=l9_178;
float3 l9_181=l9_180;
return l9_181;
}
else
{
if (sc_SoftwareBlendMode_tmp==34)
{
float3 param_6=a;
float3 param_7=b;
float3 l9_182=param_6;
float3 l9_183=l9_182;
float4 l9_184;
if (l9_183.y<l9_183.z)
{
l9_184=float4(l9_183.zy,-1.0,0.66666669);
}
else
{
l9_184=float4(l9_183.yz,0.0,-0.33333334);
}
float4 l9_185=l9_184;
float4 l9_186;
if (l9_183.x<l9_185.x)
{
l9_186=float4(l9_185.xyw,l9_183.x);
}
else
{
l9_186=float4(l9_183.x,l9_185.yzx);
}
float4 l9_187=l9_186;
float l9_188=l9_187.x-fast::min(l9_187.w,l9_187.y);
float l9_189=abs(((l9_187.w-l9_187.y)/((6.0*l9_188)+1e-07))+l9_187.z);
float l9_190=l9_187.x;
float3 l9_191=float3(l9_189,l9_188,l9_190);
float3 l9_192=l9_191;
float l9_193=l9_192.z-(l9_192.y*0.5);
float l9_194=l9_192.y/((1.0-abs((2.0*l9_193)-1.0))+1e-07);
float3 l9_195=float3(l9_192.x,l9_194,l9_193);
float3 l9_196=l9_195;
float l9_197=l9_196.x;
float l9_198=l9_196.y;
float3 l9_199=param_7;
float3 l9_200=l9_199;
float4 l9_201;
if (l9_200.y<l9_200.z)
{
l9_201=float4(l9_200.zy,-1.0,0.66666669);
}
else
{
l9_201=float4(l9_200.yz,0.0,-0.33333334);
}
float4 l9_202=l9_201;
float4 l9_203;
if (l9_200.x<l9_202.x)
{
l9_203=float4(l9_202.xyw,l9_200.x);
}
else
{
l9_203=float4(l9_200.x,l9_202.yzx);
}
float4 l9_204=l9_203;
float l9_205=l9_204.x-fast::min(l9_204.w,l9_204.y);
float l9_206=abs(((l9_204.w-l9_204.y)/((6.0*l9_205)+1e-07))+l9_204.z);
float l9_207=l9_204.x;
float3 l9_208=float3(l9_206,l9_205,l9_207);
float3 l9_209=l9_208;
float l9_210=l9_209.z-(l9_209.y*0.5);
float l9_211=l9_209.y/((1.0-abs((2.0*l9_210)-1.0))+1e-07);
float3 l9_212=float3(l9_209.x,l9_211,l9_210);
float3 l9_213=float3(l9_197,l9_198,l9_212.z);
float l9_214=l9_213.x;
float l9_215=abs((6.0*l9_214)-3.0)-1.0;
float l9_216=2.0-abs((6.0*l9_214)-2.0);
float l9_217=2.0-abs((6.0*l9_214)-4.0);
float3 l9_218=fast::clamp(float3(l9_215,l9_216,l9_217),float3(0.0),float3(1.0));
float3 l9_219=l9_218;
float l9_220=(1.0-abs((2.0*l9_213.z)-1.0))*l9_213.y;
l9_219=((l9_219-float3(0.5))*l9_220)+float3(l9_213.z);
float3 l9_221=l9_219;
float3 l9_222=l9_221;
return l9_222;
}
else
{
float3 param_8=a;
float3 param_9=b;
float3 l9_223=param_8;
float l9_224=((0.29899999*l9_223.x)+(0.58700001*l9_223.y))+(0.114*l9_223.z);
float l9_225=l9_224;
float l9_226=1.0;
float l9_227=pow(l9_225,1.0/UserUniforms.correctedIntensity);
int l9_228;
if ((int(intensityTextureHasSwappedViews_tmp)!=0))
{
int l9_229=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_229=0;
}
else
{
l9_229=varStereoViewID;
}
int l9_230=l9_229;
l9_228=1-l9_230;
}
else
{
int l9_231=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_231=0;
}
else
{
l9_231=varStereoViewID;
}
int l9_232=l9_231;
l9_228=l9_232;
}
int l9_233=l9_228;
int l9_234=intensityTextureLayout_tmp;
int l9_235=l9_233;
float2 l9_236=float2(l9_227,0.5);
bool l9_237=(int(SC_USE_UV_TRANSFORM_intensityTexture_tmp)!=0);
float3x3 l9_238=UserUniforms.intensityTextureTransform;
int2 l9_239=int2(SC_SOFTWARE_WRAP_MODE_U_intensityTexture_tmp,SC_SOFTWARE_WRAP_MODE_V_intensityTexture_tmp);
bool l9_240=(int(SC_USE_UV_MIN_MAX_intensityTexture_tmp)!=0);
float4 l9_241=UserUniforms.intensityTextureUvMinMax;
bool l9_242=(int(SC_USE_CLAMP_TO_BORDER_intensityTexture_tmp)!=0);
float4 l9_243=UserUniforms.intensityTextureBorderColor;
float l9_244=0.0;
bool l9_245=l9_242&&(!l9_240);
float l9_246=1.0;
float l9_247=l9_236.x;
int l9_248=l9_239.x;
if (l9_248==1)
{
l9_247=fract(l9_247);
}
else
{
if (l9_248==2)
{
float l9_249=fract(l9_247);
float l9_250=l9_247-l9_249;
float l9_251=step(0.25,fract(l9_250*0.5));
l9_247=mix(l9_249,1.0-l9_249,fast::clamp(l9_251,0.0,1.0));
}
}
float l9_252=l9_247;
l9_236.x=l9_252;
float l9_253=l9_236.y;
int l9_254=l9_239.y;
if (l9_254==1)
{
l9_253=fract(l9_253);
}
else
{
if (l9_254==2)
{
float l9_255=fract(l9_253);
float l9_256=l9_253-l9_255;
float l9_257=step(0.25,fract(l9_256*0.5));
l9_253=mix(l9_255,1.0-l9_255,fast::clamp(l9_257,0.0,1.0));
}
}
float l9_258=l9_253;
l9_236.y=l9_258;
if (l9_240)
{
bool l9_259=l9_242;
bool l9_260;
if (l9_259)
{
l9_260=l9_239.x==3;
}
else
{
l9_260=l9_259;
}
float l9_261=l9_236.x;
float l9_262=l9_241.x;
float l9_263=l9_241.z;
bool l9_264=l9_260;
float l9_265=l9_246;
float l9_266=fast::clamp(l9_261,l9_262,l9_263);
float l9_267=step(abs(l9_261-l9_266),9.9999997e-06);
l9_265*=(l9_267+((1.0-float(l9_264))*(1.0-l9_267)));
float l9_268=l9_266;
l9_246=l9_265;
l9_236.x=l9_268;
bool l9_269=l9_242;
bool l9_270;
if (l9_269)
{
l9_270=l9_239.y==3;
}
else
{
l9_270=l9_269;
}
float l9_271=l9_236.y;
float l9_272=l9_241.y;
float l9_273=l9_241.w;
bool l9_274=l9_270;
float l9_275=l9_246;
float l9_276=fast::clamp(l9_271,l9_272,l9_273);
float l9_277=step(abs(l9_271-l9_276),9.9999997e-06);
l9_275*=(l9_277+((1.0-float(l9_274))*(1.0-l9_277)));
float l9_278=l9_276;
l9_246=l9_275;
l9_236.y=l9_278;
}
float2 l9_279=l9_236;
bool l9_280=l9_237;
float3x3 l9_281=l9_238;
if (l9_280)
{
l9_279=float2((l9_281*float3(l9_279,1.0)).xy);
}
float2 l9_282=l9_279;
l9_236=l9_282;
float l9_283=l9_236.x;
int l9_284=l9_239.x;
bool l9_285=l9_245;
float l9_286=l9_246;
if ((l9_284==0)||(l9_284==3))
{
float l9_287=l9_283;
float l9_288=0.0;
float l9_289=1.0;
bool l9_290=l9_285;
float l9_291=l9_286;
float l9_292=fast::clamp(l9_287,l9_288,l9_289);
float l9_293=step(abs(l9_287-l9_292),9.9999997e-06);
l9_291*=(l9_293+((1.0-float(l9_290))*(1.0-l9_293)));
float l9_294=l9_292;
l9_286=l9_291;
l9_283=l9_294;
}
float l9_295=l9_283;
l9_246=l9_286;
l9_236.x=l9_295;
float l9_296=l9_236.y;
int l9_297=l9_239.y;
bool l9_298=l9_245;
float l9_299=l9_246;
if ((l9_297==0)||(l9_297==3))
{
float l9_300=l9_296;
float l9_301=0.0;
float l9_302=1.0;
bool l9_303=l9_298;
float l9_304=l9_299;
float l9_305=fast::clamp(l9_300,l9_301,l9_302);
float l9_306=step(abs(l9_300-l9_305),9.9999997e-06);
l9_304*=(l9_306+((1.0-float(l9_303))*(1.0-l9_306)));
float l9_307=l9_305;
l9_299=l9_304;
l9_296=l9_307;
}
float l9_308=l9_296;
l9_246=l9_299;
l9_236.y=l9_308;
float2 l9_309=l9_236;
int l9_310=l9_234;
int l9_311=l9_235;
float l9_312=l9_244;
float2 l9_313=l9_309;
int l9_314=l9_310;
int l9_315=l9_311;
float3 l9_316=float3(0.0);
if (l9_314==0)
{
l9_316=float3(l9_313,0.0);
}
else
{
if (l9_314==1)
{
l9_316=float3(l9_313.x,(l9_313.y*0.5)+(0.5-(float(l9_315)*0.5)),0.0);
}
else
{
l9_316=float3(l9_313,float(l9_315));
}
}
float3 l9_317=l9_316;
float3 l9_318=l9_317;
float4 l9_319=intensityTexture.sample(intensityTextureSmpSC,l9_318.xy,bias(l9_312));
float4 l9_320=l9_319;
if (l9_242)
{
l9_320=mix(l9_243,l9_320,float4(l9_246));
}
float4 l9_321=l9_320;
float3 l9_322=l9_321.xyz;
float3 l9_323=l9_322;
float l9_324=16.0;
float l9_325=((((l9_323.x*256.0)+l9_323.y)+(l9_323.z/256.0))/257.00391)*l9_324;
float l9_326=l9_325;
if (sc_SoftwareBlendMode_tmp==43)
{
l9_326=fast::max(l9_326,1.0);
}
if (sc_SoftwareBlendMode_tmp==44)
{
l9_326=fast::min(l9_326,1.0);
}
float l9_327=l9_225;
float3 l9_328=param_8;
float3 l9_329=param_9;
float l9_330=l9_226;
float l9_331=l9_326;
float3 l9_332=transformColor(l9_327,l9_328,l9_329,l9_330,l9_331);
return l9_332;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
float4 sc_OutputMotionVectorIfNeeded(thread const float4& finalColor,thread float4& varPosAndMotion,thread float4& varNormalAndMotion)
{
if ((int(sc_MotionVectorsPass_tmp)!=0))
{
float2 param=float2(varPosAndMotion.w,varNormalAndMotion.w);
float l9_0=(param.x*5.0)+0.5;
float l9_1=floor(l9_0*65535.0);
float l9_2=floor(l9_1*0.00390625);
float2 l9_3=float2(l9_2/255.0,(l9_1-(l9_2*256.0))/255.0);
float l9_4=(param.y*5.0)+0.5;
float l9_5=floor(l9_4*65535.0);
float l9_6=floor(l9_5*0.00390625);
float2 l9_7=float2(l9_6/255.0,(l9_5-(l9_6*256.0))/255.0);
float4 l9_8=float4(l9_3,l9_7);
return l9_8;
}
else
{
return finalColor;
}
}
fragment main_frag_out main_frag(main_frag_in in [[stage_in]],constant sc_Set0& sc_set0 [[buffer(0)]],constant sc_Set1& sc_set1 [[buffer(1)]],constant sc_Set2& sc_set2 [[buffer(2)]],float4 gl_FragCoord [[position]])
{
main_frag_out out={};
if ((int(sc_DepthOnly_tmp)!=0))
{
return out;
}
if ((sc_StereoRenderingMode_tmp==1)&&(sc_StereoRendering_IsClipDistanceEnabled_tmp==0))
{
if (in.varClipDistance<0.0)
{
discard_fragment();
}
}
ssPreviewInfo PreviewInfo;
PreviewInfo.Color=in.PreviewVertexColor;
PreviewInfo.Saved=((in.PreviewVertexSaved*1.0)!=0.0) ? true : false;
float4 FinalColor=float4(1.0);
ssGlobals Globals;
Globals.gTimeElapsed=(*sc_set1.sc_CameraUBO).sc_Time.x;
Globals.gTimeDelta=(*sc_set1.sc_CameraUBO).sc_Time.y;
if ((*sc_set2.sc_RTCasterUBO).sc_RayTracingCasterConfiguration.x!=0u)
{
float4 l9_0=gl_FragCoord;
int2 param=int2(l9_0.xy);
sc_RayTracingHitPayload rhp=sc_RayTracingEvaluateHitPayload(param,(*sc_set2.sc_DrawCallUBO),(*sc_set0.sc_RayTracingCasterVertexBuffer),(*sc_set0.sc_RayTracingCasterNonAnimatedVertexBuffer),(*sc_set2.sc_RTCasterUBO),(*sc_set0.sc_RayTracingCasterIndexBuffer),sc_set0.sc_RayTracingHitCasterIdAndBarycentric,sc_set0.sc_RayTracingHitCasterIdAndBarycentricSmpSC,sc_set0.sc_RayTracingRayDirection,sc_set0.sc_RayTracingRayDirectionSmpSC);
if (rhp.id.x!=((*sc_set2.sc_RTCasterUBO).sc_RayTracingCasterConfiguration.y&65535u))
{
return out;
}
Globals.Surface_UVCoord0=rhp.uv0;
Globals.Surface_UVCoord1=rhp.uv1;
int l9_1=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_1=0;
}
else
{
l9_1=in.varStereoViewID;
}
int l9_2=l9_1;
float4 emitterPositionCS=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_2]*float4(rhp.positionWS,1.0);
Globals.gScreenCoord=((emitterPositionCS.xy/float2(emitterPositionCS.w))*0.5)+float2(0.5);
}
else
{
Globals.Surface_UVCoord0=in.varTex01.xy;
Globals.Surface_UVCoord1=in.varTex01.zw;
float4 l9_3=gl_FragCoord;
float2 l9_4=l9_3.xy*(*sc_set1.sc_CameraUBO).sc_CurrentRenderTargetDims.zw;
float2 l9_5=l9_4;
float2 l9_6=float2(0.0);
if (sc_StereoRenderingMode_tmp==1)
{
int l9_7=1;
int l9_8=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_8=0;
}
else
{
l9_8=in.varStereoViewID;
}
int l9_9=l9_8;
int l9_10=l9_9;
float3 l9_11=float3(l9_5,0.0);
int l9_12=l9_7;
int l9_13=l9_10;
if (l9_12==1)
{
l9_11.y=((2.0*l9_11.y)+float(l9_13))-1.0;
}
float2 l9_14=l9_11.xy;
l9_6=l9_14;
}
else
{
l9_6=l9_5;
}
float2 l9_15=l9_6;
float2 l9_16=l9_15;
Globals.gScreenCoord=l9_16;
}
float4 Output_N5=float4(0.0);
float4 param_1=(*sc_set2.UserUniforms).baseColor;
Output_N5=param_1;
float4 Value_N384=float4(0.0);
Value_N384=Output_N5;
float4 Result_N369=float4(0.0);
float4 param_2=float4(0.0);
float4 param_3=(*sc_set2.UserUniforms).Port_Default_N369;
ssGlobals param_5=Globals;
float4 param_4;
if ((int(ENABLE_BASE_TEX_tmp)!=0))
{
float2 l9_17=float2(0.0);
float2 l9_18=float2(0.0);
float2 l9_19=float2(0.0);
float2 l9_20=float2(0.0);
float2 l9_21=float2(0.0);
float2 l9_22=float2(0.0);
ssGlobals l9_23=param_5;
float2 l9_24;
if (NODE_27_DROPLIST_ITEM_tmp==0)
{
float2 l9_25=float2(0.0);
l9_25=l9_23.Surface_UVCoord0;
l9_18=l9_25;
l9_24=l9_18;
}
else
{
if (NODE_27_DROPLIST_ITEM_tmp==1)
{
float2 l9_26=float2(0.0);
l9_26=l9_23.Surface_UVCoord1;
l9_19=l9_26;
l9_24=l9_19;
}
else
{
if (NODE_27_DROPLIST_ITEM_tmp==2)
{
float2 l9_27=float2(0.0);
l9_27=l9_23.Surface_UVCoord0;
float2 l9_28=float2(0.0);
float2 l9_29=float2(0.0);
float2 l9_30=float2(0.0);
ssGlobals l9_31=l9_23;
float2 l9_32;
if ((int(uv2EnableAnimation_tmp)!=0))
{
float2 l9_33=float2(0.0);
float2 l9_34=float2(0.0);
float2 l9_35=float2(0.0);
float2 l9_36=float2(0.0);
float2 l9_37=float2(0.0);
ssGlobals l9_38=l9_31;
float2 l9_39;
if (NODE_13_DROPLIST_ITEM_tmp==0)
{
float2 l9_40=float2(0.0);
l9_40=l9_38.Surface_UVCoord0;
l9_34=l9_40;
l9_39=l9_34;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==1)
{
float2 l9_41=float2(0.0);
l9_41=l9_38.Surface_UVCoord1;
l9_35=l9_41;
l9_39=l9_35;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==2)
{
float2 l9_42=float2(0.0);
l9_42=l9_38.gScreenCoord;
l9_36=l9_42;
l9_39=l9_36;
}
else
{
float2 l9_43=float2(0.0);
l9_43=l9_38.Surface_UVCoord0;
l9_37=l9_43;
l9_39=l9_37;
}
}
}
l9_33=l9_39;
float2 l9_44=float2(0.0);
float2 l9_45=(*sc_set2.UserUniforms).uv2Scale;
l9_44=l9_45;
float2 l9_46=float2(0.0);
l9_46=l9_44;
float2 l9_47=float2(0.0);
float2 l9_48=(*sc_set2.UserUniforms).uv2Offset;
l9_47=l9_48;
float2 l9_49=float2(0.0);
l9_49=l9_47;
float2 l9_50=float2(0.0);
l9_50=(l9_33*l9_46)+l9_49;
float2 l9_51=float2(0.0);
l9_51=l9_50+(l9_49*(l9_31.gTimeElapsed*(*sc_set2.UserUniforms).Port_Speed_N022));
l9_29=l9_51;
l9_32=l9_29;
}
else
{
float2 l9_52=float2(0.0);
float2 l9_53=float2(0.0);
float2 l9_54=float2(0.0);
float2 l9_55=float2(0.0);
float2 l9_56=float2(0.0);
ssGlobals l9_57=l9_31;
float2 l9_58;
if (NODE_13_DROPLIST_ITEM_tmp==0)
{
float2 l9_59=float2(0.0);
l9_59=l9_57.Surface_UVCoord0;
l9_53=l9_59;
l9_58=l9_53;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==1)
{
float2 l9_60=float2(0.0);
l9_60=l9_57.Surface_UVCoord1;
l9_54=l9_60;
l9_58=l9_54;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==2)
{
float2 l9_61=float2(0.0);
l9_61=l9_57.gScreenCoord;
l9_55=l9_61;
l9_58=l9_55;
}
else
{
float2 l9_62=float2(0.0);
l9_62=l9_57.Surface_UVCoord0;
l9_56=l9_62;
l9_58=l9_56;
}
}
}
l9_52=l9_58;
float2 l9_63=float2(0.0);
float2 l9_64=(*sc_set2.UserUniforms).uv2Scale;
l9_63=l9_64;
float2 l9_65=float2(0.0);
l9_65=l9_63;
float2 l9_66=float2(0.0);
float2 l9_67=(*sc_set2.UserUniforms).uv2Offset;
l9_66=l9_67;
float2 l9_68=float2(0.0);
l9_68=l9_66;
float2 l9_69=float2(0.0);
l9_69=(l9_52*l9_65)+l9_68;
l9_30=l9_69;
l9_32=l9_30;
}
l9_28=l9_32;
float l9_70=0.0;
float l9_71;
if ((int(Tweak_N67_tmp)!=0))
{
l9_71=1.001;
}
else
{
l9_71=0.001;
}
l9_71-=0.001;
l9_70=l9_71;
float l9_72=0.0;
l9_72=l9_70;
float2 l9_73=float2(0.0);
l9_73=mix(l9_27,l9_28,float2(l9_72));
float2 l9_74=float2(0.0);
l9_74=l9_73;
float2 l9_75=float2(0.0);
l9_75=l9_74;
l9_20=l9_75;
l9_24=l9_20;
}
else
{
if (NODE_27_DROPLIST_ITEM_tmp==3)
{
float2 l9_76=float2(0.0);
l9_76=l9_23.Surface_UVCoord0;
float2 l9_77=float2(0.0);
float2 l9_78=float2(0.0);
float2 l9_79=float2(0.0);
ssGlobals l9_80=l9_23;
float2 l9_81;
if ((int(uv3EnableAnimation_tmp)!=0))
{
float2 l9_82=float2(0.0);
float2 l9_83=float2(0.0);
float2 l9_84=float2(0.0);
float2 l9_85=float2(0.0);
float2 l9_86=float2(0.0);
float2 l9_87=float2(0.0);
ssGlobals l9_88=l9_80;
float2 l9_89;
if (NODE_49_DROPLIST_ITEM_tmp==0)
{
float2 l9_90=float2(0.0);
l9_90=l9_88.Surface_UVCoord0;
l9_83=l9_90;
l9_89=l9_83;
}
else
{
if (NODE_49_DROPLIST_ITEM_tmp==1)
{
float2 l9_91=float2(0.0);
l9_91=l9_88.Surface_UVCoord1;
l9_84=l9_91;
l9_89=l9_84;
}
else
{
if (NODE_49_DROPLIST_ITEM_tmp==2)
{
float2 l9_92=float2(0.0);
l9_92=l9_88.gScreenCoord;
l9_85=l9_92;
l9_89=l9_85;
}
else
{
if (NODE_49_DROPLIST_ITEM_tmp==3)
{
float2 l9_93=float2(0.0);
l9_93=l9_88.Surface_UVCoord0;
float2 l9_94=float2(0.0);
float2 l9_95=float2(0.0);
float2 l9_96=float2(0.0);
ssGlobals l9_97=l9_88;
float2 l9_98;
if ((int(uv2EnableAnimation_tmp)!=0))
{
float2 l9_99=float2(0.0);
float2 l9_100=float2(0.0);
float2 l9_101=float2(0.0);
float2 l9_102=float2(0.0);
float2 l9_103=float2(0.0);
ssGlobals l9_104=l9_97;
float2 l9_105;
if (NODE_13_DROPLIST_ITEM_tmp==0)
{
float2 l9_106=float2(0.0);
l9_106=l9_104.Surface_UVCoord0;
l9_100=l9_106;
l9_105=l9_100;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==1)
{
float2 l9_107=float2(0.0);
l9_107=l9_104.Surface_UVCoord1;
l9_101=l9_107;
l9_105=l9_101;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==2)
{
float2 l9_108=float2(0.0);
l9_108=l9_104.gScreenCoord;
l9_102=l9_108;
l9_105=l9_102;
}
else
{
float2 l9_109=float2(0.0);
l9_109=l9_104.Surface_UVCoord0;
l9_103=l9_109;
l9_105=l9_103;
}
}
}
l9_99=l9_105;
float2 l9_110=float2(0.0);
float2 l9_111=(*sc_set2.UserUniforms).uv2Scale;
l9_110=l9_111;
float2 l9_112=float2(0.0);
l9_112=l9_110;
float2 l9_113=float2(0.0);
float2 l9_114=(*sc_set2.UserUniforms).uv2Offset;
l9_113=l9_114;
float2 l9_115=float2(0.0);
l9_115=l9_113;
float2 l9_116=float2(0.0);
l9_116=(l9_99*l9_112)+l9_115;
float2 l9_117=float2(0.0);
l9_117=l9_116+(l9_115*(l9_97.gTimeElapsed*(*sc_set2.UserUniforms).Port_Speed_N022));
l9_95=l9_117;
l9_98=l9_95;
}
else
{
float2 l9_118=float2(0.0);
float2 l9_119=float2(0.0);
float2 l9_120=float2(0.0);
float2 l9_121=float2(0.0);
float2 l9_122=float2(0.0);
ssGlobals l9_123=l9_97;
float2 l9_124;
if (NODE_13_DROPLIST_ITEM_tmp==0)
{
float2 l9_125=float2(0.0);
l9_125=l9_123.Surface_UVCoord0;
l9_119=l9_125;
l9_124=l9_119;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==1)
{
float2 l9_126=float2(0.0);
l9_126=l9_123.Surface_UVCoord1;
l9_120=l9_126;
l9_124=l9_120;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==2)
{
float2 l9_127=float2(0.0);
l9_127=l9_123.gScreenCoord;
l9_121=l9_127;
l9_124=l9_121;
}
else
{
float2 l9_128=float2(0.0);
l9_128=l9_123.Surface_UVCoord0;
l9_122=l9_128;
l9_124=l9_122;
}
}
}
l9_118=l9_124;
float2 l9_129=float2(0.0);
float2 l9_130=(*sc_set2.UserUniforms).uv2Scale;
l9_129=l9_130;
float2 l9_131=float2(0.0);
l9_131=l9_129;
float2 l9_132=float2(0.0);
float2 l9_133=(*sc_set2.UserUniforms).uv2Offset;
l9_132=l9_133;
float2 l9_134=float2(0.0);
l9_134=l9_132;
float2 l9_135=float2(0.0);
l9_135=(l9_118*l9_131)+l9_134;
l9_96=l9_135;
l9_98=l9_96;
}
l9_94=l9_98;
float l9_136=0.0;
float l9_137;
if ((int(Tweak_N67_tmp)!=0))
{
l9_137=1.001;
}
else
{
l9_137=0.001;
}
l9_137-=0.001;
l9_136=l9_137;
float l9_138=0.0;
l9_138=l9_136;
float2 l9_139=float2(0.0);
l9_139=mix(l9_93,l9_94,float2(l9_138));
float2 l9_140=float2(0.0);
l9_140=l9_139;
float2 l9_141=float2(0.0);
l9_141=l9_140;
l9_86=l9_141;
l9_89=l9_86;
}
else
{
float2 l9_142=float2(0.0);
l9_142=l9_88.Surface_UVCoord0;
l9_87=l9_142;
l9_89=l9_87;
}
}
}
}
l9_82=l9_89;
float2 l9_143=float2(0.0);
float2 l9_144=(*sc_set2.UserUniforms).uv3Scale;
l9_143=l9_144;
float2 l9_145=float2(0.0);
l9_145=l9_143;
float2 l9_146=float2(0.0);
float2 l9_147=(*sc_set2.UserUniforms).uv3Offset;
l9_146=l9_147;
float2 l9_148=float2(0.0);
l9_148=l9_146;
float2 l9_149=float2(0.0);
l9_149=(l9_82*l9_145)+l9_148;
float2 l9_150=float2(0.0);
l9_150=l9_149+(l9_148*(l9_80.gTimeElapsed*(*sc_set2.UserUniforms).Port_Speed_N063));
l9_78=l9_150;
l9_81=l9_78;
}
else
{
float2 l9_151=float2(0.0);
float2 l9_152=float2(0.0);
float2 l9_153=float2(0.0);
float2 l9_154=float2(0.0);
float2 l9_155=float2(0.0);
float2 l9_156=float2(0.0);
ssGlobals l9_157=l9_80;
float2 l9_158;
if (NODE_49_DROPLIST_ITEM_tmp==0)
{
float2 l9_159=float2(0.0);
l9_159=l9_157.Surface_UVCoord0;
l9_152=l9_159;
l9_158=l9_152;
}
else
{
if (NODE_49_DROPLIST_ITEM_tmp==1)
{
float2 l9_160=float2(0.0);
l9_160=l9_157.Surface_UVCoord1;
l9_153=l9_160;
l9_158=l9_153;
}
else
{
if (NODE_49_DROPLIST_ITEM_tmp==2)
{
float2 l9_161=float2(0.0);
l9_161=l9_157.gScreenCoord;
l9_154=l9_161;
l9_158=l9_154;
}
else
{
if (NODE_49_DROPLIST_ITEM_tmp==3)
{
float2 l9_162=float2(0.0);
l9_162=l9_157.Surface_UVCoord0;
float2 l9_163=float2(0.0);
float2 l9_164=float2(0.0);
float2 l9_165=float2(0.0);
ssGlobals l9_166=l9_157;
float2 l9_167;
if ((int(uv2EnableAnimation_tmp)!=0))
{
float2 l9_168=float2(0.0);
float2 l9_169=float2(0.0);
float2 l9_170=float2(0.0);
float2 l9_171=float2(0.0);
float2 l9_172=float2(0.0);
ssGlobals l9_173=l9_166;
float2 l9_174;
if (NODE_13_DROPLIST_ITEM_tmp==0)
{
float2 l9_175=float2(0.0);
l9_175=l9_173.Surface_UVCoord0;
l9_169=l9_175;
l9_174=l9_169;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==1)
{
float2 l9_176=float2(0.0);
l9_176=l9_173.Surface_UVCoord1;
l9_170=l9_176;
l9_174=l9_170;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==2)
{
float2 l9_177=float2(0.0);
l9_177=l9_173.gScreenCoord;
l9_171=l9_177;
l9_174=l9_171;
}
else
{
float2 l9_178=float2(0.0);
l9_178=l9_173.Surface_UVCoord0;
l9_172=l9_178;
l9_174=l9_172;
}
}
}
l9_168=l9_174;
float2 l9_179=float2(0.0);
float2 l9_180=(*sc_set2.UserUniforms).uv2Scale;
l9_179=l9_180;
float2 l9_181=float2(0.0);
l9_181=l9_179;
float2 l9_182=float2(0.0);
float2 l9_183=(*sc_set2.UserUniforms).uv2Offset;
l9_182=l9_183;
float2 l9_184=float2(0.0);
l9_184=l9_182;
float2 l9_185=float2(0.0);
l9_185=(l9_168*l9_181)+l9_184;
float2 l9_186=float2(0.0);
l9_186=l9_185+(l9_184*(l9_166.gTimeElapsed*(*sc_set2.UserUniforms).Port_Speed_N022));
l9_164=l9_186;
l9_167=l9_164;
}
else
{
float2 l9_187=float2(0.0);
float2 l9_188=float2(0.0);
float2 l9_189=float2(0.0);
float2 l9_190=float2(0.0);
float2 l9_191=float2(0.0);
ssGlobals l9_192=l9_166;
float2 l9_193;
if (NODE_13_DROPLIST_ITEM_tmp==0)
{
float2 l9_194=float2(0.0);
l9_194=l9_192.Surface_UVCoord0;
l9_188=l9_194;
l9_193=l9_188;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==1)
{
float2 l9_195=float2(0.0);
l9_195=l9_192.Surface_UVCoord1;
l9_189=l9_195;
l9_193=l9_189;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==2)
{
float2 l9_196=float2(0.0);
l9_196=l9_192.gScreenCoord;
l9_190=l9_196;
l9_193=l9_190;
}
else
{
float2 l9_197=float2(0.0);
l9_197=l9_192.Surface_UVCoord0;
l9_191=l9_197;
l9_193=l9_191;
}
}
}
l9_187=l9_193;
float2 l9_198=float2(0.0);
float2 l9_199=(*sc_set2.UserUniforms).uv2Scale;
l9_198=l9_199;
float2 l9_200=float2(0.0);
l9_200=l9_198;
float2 l9_201=float2(0.0);
float2 l9_202=(*sc_set2.UserUniforms).uv2Offset;
l9_201=l9_202;
float2 l9_203=float2(0.0);
l9_203=l9_201;
float2 l9_204=float2(0.0);
l9_204=(l9_187*l9_200)+l9_203;
l9_165=l9_204;
l9_167=l9_165;
}
l9_163=l9_167;
float l9_205=0.0;
float l9_206;
if ((int(Tweak_N67_tmp)!=0))
{
l9_206=1.001;
}
else
{
l9_206=0.001;
}
l9_206-=0.001;
l9_205=l9_206;
float l9_207=0.0;
l9_207=l9_205;
float2 l9_208=float2(0.0);
l9_208=mix(l9_162,l9_163,float2(l9_207));
float2 l9_209=float2(0.0);
l9_209=l9_208;
float2 l9_210=float2(0.0);
l9_210=l9_209;
l9_155=l9_210;
l9_158=l9_155;
}
else
{
float2 l9_211=float2(0.0);
l9_211=l9_157.Surface_UVCoord0;
l9_156=l9_211;
l9_158=l9_156;
}
}
}
}
l9_151=l9_158;
float2 l9_212=float2(0.0);
float2 l9_213=(*sc_set2.UserUniforms).uv3Scale;
l9_212=l9_213;
float2 l9_214=float2(0.0);
l9_214=l9_212;
float2 l9_215=float2(0.0);
float2 l9_216=(*sc_set2.UserUniforms).uv3Offset;
l9_215=l9_216;
float2 l9_217=float2(0.0);
l9_217=l9_215;
float2 l9_218=float2(0.0);
l9_218=(l9_151*l9_214)+l9_217;
l9_79=l9_218;
l9_81=l9_79;
}
l9_77=l9_81;
float l9_219=0.0;
float l9_220;
if ((int(Tweak_N11_tmp)!=0))
{
l9_220=1.001;
}
else
{
l9_220=0.001;
}
l9_220-=0.001;
l9_219=l9_220;
float l9_221=0.0;
l9_221=l9_219;
float2 l9_222=float2(0.0);
l9_222=mix(l9_76,l9_77,float2(l9_221));
float2 l9_223=float2(0.0);
l9_223=l9_222;
float2 l9_224=float2(0.0);
l9_224=l9_223;
l9_21=l9_224;
l9_24=l9_21;
}
else
{
float2 l9_225=float2(0.0);
l9_225=l9_23.Surface_UVCoord0;
l9_22=l9_225;
l9_24=l9_22;
}
}
}
}
l9_17=l9_24;
float4 l9_226=float4(0.0);
int l9_227;
if ((int(baseTexHasSwappedViews_tmp)!=0))
{
int l9_228=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_228=0;
}
else
{
l9_228=in.varStereoViewID;
}
int l9_229=l9_228;
l9_227=1-l9_229;
}
else
{
int l9_230=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_230=0;
}
else
{
l9_230=in.varStereoViewID;
}
int l9_231=l9_230;
l9_227=l9_231;
}
int l9_232=l9_227;
int l9_233=baseTexLayout_tmp;
int l9_234=l9_232;
float2 l9_235=l9_17;
bool l9_236=(int(SC_USE_UV_TRANSFORM_baseTex_tmp)!=0);
float3x3 l9_237=(*sc_set2.UserUniforms).baseTexTransform;
int2 l9_238=int2(SC_SOFTWARE_WRAP_MODE_U_baseTex_tmp,SC_SOFTWARE_WRAP_MODE_V_baseTex_tmp);
bool l9_239=(int(SC_USE_UV_MIN_MAX_baseTex_tmp)!=0);
float4 l9_240=(*sc_set2.UserUniforms).baseTexUvMinMax;
bool l9_241=(int(SC_USE_CLAMP_TO_BORDER_baseTex_tmp)!=0);
float4 l9_242=(*sc_set2.UserUniforms).baseTexBorderColor;
float l9_243=0.0;
bool l9_244=l9_241&&(!l9_239);
float l9_245=1.0;
float l9_246=l9_235.x;
int l9_247=l9_238.x;
if (l9_247==1)
{
l9_246=fract(l9_246);
}
else
{
if (l9_247==2)
{
float l9_248=fract(l9_246);
float l9_249=l9_246-l9_248;
float l9_250=step(0.25,fract(l9_249*0.5));
l9_246=mix(l9_248,1.0-l9_248,fast::clamp(l9_250,0.0,1.0));
}
}
float l9_251=l9_246;
l9_235.x=l9_251;
float l9_252=l9_235.y;
int l9_253=l9_238.y;
if (l9_253==1)
{
l9_252=fract(l9_252);
}
else
{
if (l9_253==2)
{
float l9_254=fract(l9_252);
float l9_255=l9_252-l9_254;
float l9_256=step(0.25,fract(l9_255*0.5));
l9_252=mix(l9_254,1.0-l9_254,fast::clamp(l9_256,0.0,1.0));
}
}
float l9_257=l9_252;
l9_235.y=l9_257;
if (l9_239)
{
bool l9_258=l9_241;
bool l9_259;
if (l9_258)
{
l9_259=l9_238.x==3;
}
else
{
l9_259=l9_258;
}
float l9_260=l9_235.x;
float l9_261=l9_240.x;
float l9_262=l9_240.z;
bool l9_263=l9_259;
float l9_264=l9_245;
float l9_265=fast::clamp(l9_260,l9_261,l9_262);
float l9_266=step(abs(l9_260-l9_265),9.9999997e-06);
l9_264*=(l9_266+((1.0-float(l9_263))*(1.0-l9_266)));
float l9_267=l9_265;
l9_245=l9_264;
l9_235.x=l9_267;
bool l9_268=l9_241;
bool l9_269;
if (l9_268)
{
l9_269=l9_238.y==3;
}
else
{
l9_269=l9_268;
}
float l9_270=l9_235.y;
float l9_271=l9_240.y;
float l9_272=l9_240.w;
bool l9_273=l9_269;
float l9_274=l9_245;
float l9_275=fast::clamp(l9_270,l9_271,l9_272);
float l9_276=step(abs(l9_270-l9_275),9.9999997e-06);
l9_274*=(l9_276+((1.0-float(l9_273))*(1.0-l9_276)));
float l9_277=l9_275;
l9_245=l9_274;
l9_235.y=l9_277;
}
float2 l9_278=l9_235;
bool l9_279=l9_236;
float3x3 l9_280=l9_237;
if (l9_279)
{
l9_278=float2((l9_280*float3(l9_278,1.0)).xy);
}
float2 l9_281=l9_278;
l9_235=l9_281;
float l9_282=l9_235.x;
int l9_283=l9_238.x;
bool l9_284=l9_244;
float l9_285=l9_245;
if ((l9_283==0)||(l9_283==3))
{
float l9_286=l9_282;
float l9_287=0.0;
float l9_288=1.0;
bool l9_289=l9_284;
float l9_290=l9_285;
float l9_291=fast::clamp(l9_286,l9_287,l9_288);
float l9_292=step(abs(l9_286-l9_291),9.9999997e-06);
l9_290*=(l9_292+((1.0-float(l9_289))*(1.0-l9_292)));
float l9_293=l9_291;
l9_285=l9_290;
l9_282=l9_293;
}
float l9_294=l9_282;
l9_245=l9_285;
l9_235.x=l9_294;
float l9_295=l9_235.y;
int l9_296=l9_238.y;
bool l9_297=l9_244;
float l9_298=l9_245;
if ((l9_296==0)||(l9_296==3))
{
float l9_299=l9_295;
float l9_300=0.0;
float l9_301=1.0;
bool l9_302=l9_297;
float l9_303=l9_298;
float l9_304=fast::clamp(l9_299,l9_300,l9_301);
float l9_305=step(abs(l9_299-l9_304),9.9999997e-06);
l9_303*=(l9_305+((1.0-float(l9_302))*(1.0-l9_305)));
float l9_306=l9_304;
l9_298=l9_303;
l9_295=l9_306;
}
float l9_307=l9_295;
l9_245=l9_298;
l9_235.y=l9_307;
float2 l9_308=l9_235;
int l9_309=l9_233;
int l9_310=l9_234;
float l9_311=l9_243;
float2 l9_312=l9_308;
int l9_313=l9_309;
int l9_314=l9_310;
float3 l9_315=float3(0.0);
if (l9_313==0)
{
l9_315=float3(l9_312,0.0);
}
else
{
if (l9_313==1)
{
l9_315=float3(l9_312.x,(l9_312.y*0.5)+(0.5-(float(l9_314)*0.5)),0.0);
}
else
{
l9_315=float3(l9_312,float(l9_314));
}
}
float3 l9_316=l9_315;
float3 l9_317=l9_316;
float4 l9_318=sc_set0.baseTex.sample(sc_set0.baseTexSmpSC,l9_317.xy,bias(l9_311));
float4 l9_319=l9_318;
if (l9_241)
{
l9_319=mix(l9_242,l9_319,float4(l9_245));
}
float4 l9_320=l9_319;
l9_226=l9_320;
param_2=l9_226;
param_4=param_2;
}
else
{
param_4=param_3;
}
Result_N369=param_4;
float4 Output_N148=float4(0.0);
Output_N148=Value_N384*Result_N369;
float4 Export_N385=float4(0.0);
Export_N385=Output_N148;
float4 Value_N166=float4(0.0);
Value_N166=Export_N385;
float Output_N168=0.0;
Output_N168=Value_N166.w;
float Result_N204=0.0;
float param_6=0.0;
float param_7=(*sc_set2.UserUniforms).Port_Default_N204;
ssGlobals param_9=Globals;
float param_8;
if ((int(ENABLE_OPACITY_TEX_tmp)!=0))
{
float2 l9_321=float2(0.0);
float2 l9_322=float2(0.0);
float2 l9_323=float2(0.0);
float2 l9_324=float2(0.0);
float2 l9_325=float2(0.0);
float2 l9_326=float2(0.0);
ssGlobals l9_327=param_9;
float2 l9_328;
if (NODE_69_DROPLIST_ITEM_tmp==0)
{
float2 l9_329=float2(0.0);
l9_329=l9_327.Surface_UVCoord0;
l9_322=l9_329;
l9_328=l9_322;
}
else
{
if (NODE_69_DROPLIST_ITEM_tmp==1)
{
float2 l9_330=float2(0.0);
l9_330=l9_327.Surface_UVCoord1;
l9_323=l9_330;
l9_328=l9_323;
}
else
{
if (NODE_69_DROPLIST_ITEM_tmp==2)
{
float2 l9_331=float2(0.0);
l9_331=l9_327.Surface_UVCoord0;
float2 l9_332=float2(0.0);
float2 l9_333=float2(0.0);
float2 l9_334=float2(0.0);
ssGlobals l9_335=l9_327;
float2 l9_336;
if ((int(uv2EnableAnimation_tmp)!=0))
{
float2 l9_337=float2(0.0);
float2 l9_338=float2(0.0);
float2 l9_339=float2(0.0);
float2 l9_340=float2(0.0);
float2 l9_341=float2(0.0);
ssGlobals l9_342=l9_335;
float2 l9_343;
if (NODE_13_DROPLIST_ITEM_tmp==0)
{
float2 l9_344=float2(0.0);
l9_344=l9_342.Surface_UVCoord0;
l9_338=l9_344;
l9_343=l9_338;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==1)
{
float2 l9_345=float2(0.0);
l9_345=l9_342.Surface_UVCoord1;
l9_339=l9_345;
l9_343=l9_339;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==2)
{
float2 l9_346=float2(0.0);
l9_346=l9_342.gScreenCoord;
l9_340=l9_346;
l9_343=l9_340;
}
else
{
float2 l9_347=float2(0.0);
l9_347=l9_342.Surface_UVCoord0;
l9_341=l9_347;
l9_343=l9_341;
}
}
}
l9_337=l9_343;
float2 l9_348=float2(0.0);
float2 l9_349=(*sc_set2.UserUniforms).uv2Scale;
l9_348=l9_349;
float2 l9_350=float2(0.0);
l9_350=l9_348;
float2 l9_351=float2(0.0);
float2 l9_352=(*sc_set2.UserUniforms).uv2Offset;
l9_351=l9_352;
float2 l9_353=float2(0.0);
l9_353=l9_351;
float2 l9_354=float2(0.0);
l9_354=(l9_337*l9_350)+l9_353;
float2 l9_355=float2(0.0);
l9_355=l9_354+(l9_353*(l9_335.gTimeElapsed*(*sc_set2.UserUniforms).Port_Speed_N022));
l9_333=l9_355;
l9_336=l9_333;
}
else
{
float2 l9_356=float2(0.0);
float2 l9_357=float2(0.0);
float2 l9_358=float2(0.0);
float2 l9_359=float2(0.0);
float2 l9_360=float2(0.0);
ssGlobals l9_361=l9_335;
float2 l9_362;
if (NODE_13_DROPLIST_ITEM_tmp==0)
{
float2 l9_363=float2(0.0);
l9_363=l9_361.Surface_UVCoord0;
l9_357=l9_363;
l9_362=l9_357;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==1)
{
float2 l9_364=float2(0.0);
l9_364=l9_361.Surface_UVCoord1;
l9_358=l9_364;
l9_362=l9_358;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==2)
{
float2 l9_365=float2(0.0);
l9_365=l9_361.gScreenCoord;
l9_359=l9_365;
l9_362=l9_359;
}
else
{
float2 l9_366=float2(0.0);
l9_366=l9_361.Surface_UVCoord0;
l9_360=l9_366;
l9_362=l9_360;
}
}
}
l9_356=l9_362;
float2 l9_367=float2(0.0);
float2 l9_368=(*sc_set2.UserUniforms).uv2Scale;
l9_367=l9_368;
float2 l9_369=float2(0.0);
l9_369=l9_367;
float2 l9_370=float2(0.0);
float2 l9_371=(*sc_set2.UserUniforms).uv2Offset;
l9_370=l9_371;
float2 l9_372=float2(0.0);
l9_372=l9_370;
float2 l9_373=float2(0.0);
l9_373=(l9_356*l9_369)+l9_372;
l9_334=l9_373;
l9_336=l9_334;
}
l9_332=l9_336;
float l9_374=0.0;
float l9_375;
if ((int(Tweak_N67_tmp)!=0))
{
l9_375=1.001;
}
else
{
l9_375=0.001;
}
l9_375-=0.001;
l9_374=l9_375;
float l9_376=0.0;
l9_376=l9_374;
float2 l9_377=float2(0.0);
l9_377=mix(l9_331,l9_332,float2(l9_376));
float2 l9_378=float2(0.0);
l9_378=l9_377;
float2 l9_379=float2(0.0);
l9_379=l9_378;
l9_324=l9_379;
l9_328=l9_324;
}
else
{
if (NODE_69_DROPLIST_ITEM_tmp==3)
{
float2 l9_380=float2(0.0);
l9_380=l9_327.Surface_UVCoord0;
float2 l9_381=float2(0.0);
float2 l9_382=float2(0.0);
float2 l9_383=float2(0.0);
ssGlobals l9_384=l9_327;
float2 l9_385;
if ((int(uv3EnableAnimation_tmp)!=0))
{
float2 l9_386=float2(0.0);
float2 l9_387=float2(0.0);
float2 l9_388=float2(0.0);
float2 l9_389=float2(0.0);
float2 l9_390=float2(0.0);
float2 l9_391=float2(0.0);
ssGlobals l9_392=l9_384;
float2 l9_393;
if (NODE_49_DROPLIST_ITEM_tmp==0)
{
float2 l9_394=float2(0.0);
l9_394=l9_392.Surface_UVCoord0;
l9_387=l9_394;
l9_393=l9_387;
}
else
{
if (NODE_49_DROPLIST_ITEM_tmp==1)
{
float2 l9_395=float2(0.0);
l9_395=l9_392.Surface_UVCoord1;
l9_388=l9_395;
l9_393=l9_388;
}
else
{
if (NODE_49_DROPLIST_ITEM_tmp==2)
{
float2 l9_396=float2(0.0);
l9_396=l9_392.gScreenCoord;
l9_389=l9_396;
l9_393=l9_389;
}
else
{
if (NODE_49_DROPLIST_ITEM_tmp==3)
{
float2 l9_397=float2(0.0);
l9_397=l9_392.Surface_UVCoord0;
float2 l9_398=float2(0.0);
float2 l9_399=float2(0.0);
float2 l9_400=float2(0.0);
ssGlobals l9_401=l9_392;
float2 l9_402;
if ((int(uv2EnableAnimation_tmp)!=0))
{
float2 l9_403=float2(0.0);
float2 l9_404=float2(0.0);
float2 l9_405=float2(0.0);
float2 l9_406=float2(0.0);
float2 l9_407=float2(0.0);
ssGlobals l9_408=l9_401;
float2 l9_409;
if (NODE_13_DROPLIST_ITEM_tmp==0)
{
float2 l9_410=float2(0.0);
l9_410=l9_408.Surface_UVCoord0;
l9_404=l9_410;
l9_409=l9_404;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==1)
{
float2 l9_411=float2(0.0);
l9_411=l9_408.Surface_UVCoord1;
l9_405=l9_411;
l9_409=l9_405;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==2)
{
float2 l9_412=float2(0.0);
l9_412=l9_408.gScreenCoord;
l9_406=l9_412;
l9_409=l9_406;
}
else
{
float2 l9_413=float2(0.0);
l9_413=l9_408.Surface_UVCoord0;
l9_407=l9_413;
l9_409=l9_407;
}
}
}
l9_403=l9_409;
float2 l9_414=float2(0.0);
float2 l9_415=(*sc_set2.UserUniforms).uv2Scale;
l9_414=l9_415;
float2 l9_416=float2(0.0);
l9_416=l9_414;
float2 l9_417=float2(0.0);
float2 l9_418=(*sc_set2.UserUniforms).uv2Offset;
l9_417=l9_418;
float2 l9_419=float2(0.0);
l9_419=l9_417;
float2 l9_420=float2(0.0);
l9_420=(l9_403*l9_416)+l9_419;
float2 l9_421=float2(0.0);
l9_421=l9_420+(l9_419*(l9_401.gTimeElapsed*(*sc_set2.UserUniforms).Port_Speed_N022));
l9_399=l9_421;
l9_402=l9_399;
}
else
{
float2 l9_422=float2(0.0);
float2 l9_423=float2(0.0);
float2 l9_424=float2(0.0);
float2 l9_425=float2(0.0);
float2 l9_426=float2(0.0);
ssGlobals l9_427=l9_401;
float2 l9_428;
if (NODE_13_DROPLIST_ITEM_tmp==0)
{
float2 l9_429=float2(0.0);
l9_429=l9_427.Surface_UVCoord0;
l9_423=l9_429;
l9_428=l9_423;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==1)
{
float2 l9_430=float2(0.0);
l9_430=l9_427.Surface_UVCoord1;
l9_424=l9_430;
l9_428=l9_424;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==2)
{
float2 l9_431=float2(0.0);
l9_431=l9_427.gScreenCoord;
l9_425=l9_431;
l9_428=l9_425;
}
else
{
float2 l9_432=float2(0.0);
l9_432=l9_427.Surface_UVCoord0;
l9_426=l9_432;
l9_428=l9_426;
}
}
}
l9_422=l9_428;
float2 l9_433=float2(0.0);
float2 l9_434=(*sc_set2.UserUniforms).uv2Scale;
l9_433=l9_434;
float2 l9_435=float2(0.0);
l9_435=l9_433;
float2 l9_436=float2(0.0);
float2 l9_437=(*sc_set2.UserUniforms).uv2Offset;
l9_436=l9_437;
float2 l9_438=float2(0.0);
l9_438=l9_436;
float2 l9_439=float2(0.0);
l9_439=(l9_422*l9_435)+l9_438;
l9_400=l9_439;
l9_402=l9_400;
}
l9_398=l9_402;
float l9_440=0.0;
float l9_441;
if ((int(Tweak_N67_tmp)!=0))
{
l9_441=1.001;
}
else
{
l9_441=0.001;
}
l9_441-=0.001;
l9_440=l9_441;
float l9_442=0.0;
l9_442=l9_440;
float2 l9_443=float2(0.0);
l9_443=mix(l9_397,l9_398,float2(l9_442));
float2 l9_444=float2(0.0);
l9_444=l9_443;
float2 l9_445=float2(0.0);
l9_445=l9_444;
l9_390=l9_445;
l9_393=l9_390;
}
else
{
float2 l9_446=float2(0.0);
l9_446=l9_392.Surface_UVCoord0;
l9_391=l9_446;
l9_393=l9_391;
}
}
}
}
l9_386=l9_393;
float2 l9_447=float2(0.0);
float2 l9_448=(*sc_set2.UserUniforms).uv3Scale;
l9_447=l9_448;
float2 l9_449=float2(0.0);
l9_449=l9_447;
float2 l9_450=float2(0.0);
float2 l9_451=(*sc_set2.UserUniforms).uv3Offset;
l9_450=l9_451;
float2 l9_452=float2(0.0);
l9_452=l9_450;
float2 l9_453=float2(0.0);
l9_453=(l9_386*l9_449)+l9_452;
float2 l9_454=float2(0.0);
l9_454=l9_453+(l9_452*(l9_384.gTimeElapsed*(*sc_set2.UserUniforms).Port_Speed_N063));
l9_382=l9_454;
l9_385=l9_382;
}
else
{
float2 l9_455=float2(0.0);
float2 l9_456=float2(0.0);
float2 l9_457=float2(0.0);
float2 l9_458=float2(0.0);
float2 l9_459=float2(0.0);
float2 l9_460=float2(0.0);
ssGlobals l9_461=l9_384;
float2 l9_462;
if (NODE_49_DROPLIST_ITEM_tmp==0)
{
float2 l9_463=float2(0.0);
l9_463=l9_461.Surface_UVCoord0;
l9_456=l9_463;
l9_462=l9_456;
}
else
{
if (NODE_49_DROPLIST_ITEM_tmp==1)
{
float2 l9_464=float2(0.0);
l9_464=l9_461.Surface_UVCoord1;
l9_457=l9_464;
l9_462=l9_457;
}
else
{
if (NODE_49_DROPLIST_ITEM_tmp==2)
{
float2 l9_465=float2(0.0);
l9_465=l9_461.gScreenCoord;
l9_458=l9_465;
l9_462=l9_458;
}
else
{
if (NODE_49_DROPLIST_ITEM_tmp==3)
{
float2 l9_466=float2(0.0);
l9_466=l9_461.Surface_UVCoord0;
float2 l9_467=float2(0.0);
float2 l9_468=float2(0.0);
float2 l9_469=float2(0.0);
ssGlobals l9_470=l9_461;
float2 l9_471;
if ((int(uv2EnableAnimation_tmp)!=0))
{
float2 l9_472=float2(0.0);
float2 l9_473=float2(0.0);
float2 l9_474=float2(0.0);
float2 l9_475=float2(0.0);
float2 l9_476=float2(0.0);
ssGlobals l9_477=l9_470;
float2 l9_478;
if (NODE_13_DROPLIST_ITEM_tmp==0)
{
float2 l9_479=float2(0.0);
l9_479=l9_477.Surface_UVCoord0;
l9_473=l9_479;
l9_478=l9_473;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==1)
{
float2 l9_480=float2(0.0);
l9_480=l9_477.Surface_UVCoord1;
l9_474=l9_480;
l9_478=l9_474;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==2)
{
float2 l9_481=float2(0.0);
l9_481=l9_477.gScreenCoord;
l9_475=l9_481;
l9_478=l9_475;
}
else
{
float2 l9_482=float2(0.0);
l9_482=l9_477.Surface_UVCoord0;
l9_476=l9_482;
l9_478=l9_476;
}
}
}
l9_472=l9_478;
float2 l9_483=float2(0.0);
float2 l9_484=(*sc_set2.UserUniforms).uv2Scale;
l9_483=l9_484;
float2 l9_485=float2(0.0);
l9_485=l9_483;
float2 l9_486=float2(0.0);
float2 l9_487=(*sc_set2.UserUniforms).uv2Offset;
l9_486=l9_487;
float2 l9_488=float2(0.0);
l9_488=l9_486;
float2 l9_489=float2(0.0);
l9_489=(l9_472*l9_485)+l9_488;
float2 l9_490=float2(0.0);
l9_490=l9_489+(l9_488*(l9_470.gTimeElapsed*(*sc_set2.UserUniforms).Port_Speed_N022));
l9_468=l9_490;
l9_471=l9_468;
}
else
{
float2 l9_491=float2(0.0);
float2 l9_492=float2(0.0);
float2 l9_493=float2(0.0);
float2 l9_494=float2(0.0);
float2 l9_495=float2(0.0);
ssGlobals l9_496=l9_470;
float2 l9_497;
if (NODE_13_DROPLIST_ITEM_tmp==0)
{
float2 l9_498=float2(0.0);
l9_498=l9_496.Surface_UVCoord0;
l9_492=l9_498;
l9_497=l9_492;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==1)
{
float2 l9_499=float2(0.0);
l9_499=l9_496.Surface_UVCoord1;
l9_493=l9_499;
l9_497=l9_493;
}
else
{
if (NODE_13_DROPLIST_ITEM_tmp==2)
{
float2 l9_500=float2(0.0);
l9_500=l9_496.gScreenCoord;
l9_494=l9_500;
l9_497=l9_494;
}
else
{
float2 l9_501=float2(0.0);
l9_501=l9_496.Surface_UVCoord0;
l9_495=l9_501;
l9_497=l9_495;
}
}
}
l9_491=l9_497;
float2 l9_502=float2(0.0);
float2 l9_503=(*sc_set2.UserUniforms).uv2Scale;
l9_502=l9_503;
float2 l9_504=float2(0.0);
l9_504=l9_502;
float2 l9_505=float2(0.0);
float2 l9_506=(*sc_set2.UserUniforms).uv2Offset;
l9_505=l9_506;
float2 l9_507=float2(0.0);
l9_507=l9_505;
float2 l9_508=float2(0.0);
l9_508=(l9_491*l9_504)+l9_507;
l9_469=l9_508;
l9_471=l9_469;
}
l9_467=l9_471;
float l9_509=0.0;
float l9_510;
if ((int(Tweak_N67_tmp)!=0))
{
l9_510=1.001;
}
else
{
l9_510=0.001;
}
l9_510-=0.001;
l9_509=l9_510;
float l9_511=0.0;
l9_511=l9_509;
float2 l9_512=float2(0.0);
l9_512=mix(l9_466,l9_467,float2(l9_511));
float2 l9_513=float2(0.0);
l9_513=l9_512;
float2 l9_514=float2(0.0);
l9_514=l9_513;
l9_459=l9_514;
l9_462=l9_459;
}
else
{
float2 l9_515=float2(0.0);
l9_515=l9_461.Surface_UVCoord0;
l9_460=l9_515;
l9_462=l9_460;
}
}
}
}
l9_455=l9_462;
float2 l9_516=float2(0.0);
float2 l9_517=(*sc_set2.UserUniforms).uv3Scale;
l9_516=l9_517;
float2 l9_518=float2(0.0);
l9_518=l9_516;
float2 l9_519=float2(0.0);
float2 l9_520=(*sc_set2.UserUniforms).uv3Offset;
l9_519=l9_520;
float2 l9_521=float2(0.0);
l9_521=l9_519;
float2 l9_522=float2(0.0);
l9_522=(l9_455*l9_518)+l9_521;
l9_383=l9_522;
l9_385=l9_383;
}
l9_381=l9_385;
float l9_523=0.0;
float l9_524;
if ((int(Tweak_N11_tmp)!=0))
{
l9_524=1.001;
}
else
{
l9_524=0.001;
}
l9_524-=0.001;
l9_523=l9_524;
float l9_525=0.0;
l9_525=l9_523;
float2 l9_526=float2(0.0);
l9_526=mix(l9_380,l9_381,float2(l9_525));
float2 l9_527=float2(0.0);
l9_527=l9_526;
float2 l9_528=float2(0.0);
l9_528=l9_527;
l9_325=l9_528;
l9_328=l9_325;
}
else
{
float2 l9_529=float2(0.0);
l9_529=l9_327.Surface_UVCoord0;
l9_326=l9_529;
l9_328=l9_326;
}
}
}
}
l9_321=l9_328;
float4 l9_530=float4(0.0);
int l9_531;
if ((int(opacityTexHasSwappedViews_tmp)!=0))
{
int l9_532=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_532=0;
}
else
{
l9_532=in.varStereoViewID;
}
int l9_533=l9_532;
l9_531=1-l9_533;
}
else
{
int l9_534=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_534=0;
}
else
{
l9_534=in.varStereoViewID;
}
int l9_535=l9_534;
l9_531=l9_535;
}
int l9_536=l9_531;
int l9_537=opacityTexLayout_tmp;
int l9_538=l9_536;
float2 l9_539=l9_321;
bool l9_540=(int(SC_USE_UV_TRANSFORM_opacityTex_tmp)!=0);
float3x3 l9_541=(*sc_set2.UserUniforms).opacityTexTransform;
int2 l9_542=int2(SC_SOFTWARE_WRAP_MODE_U_opacityTex_tmp,SC_SOFTWARE_WRAP_MODE_V_opacityTex_tmp);
bool l9_543=(int(SC_USE_UV_MIN_MAX_opacityTex_tmp)!=0);
float4 l9_544=(*sc_set2.UserUniforms).opacityTexUvMinMax;
bool l9_545=(int(SC_USE_CLAMP_TO_BORDER_opacityTex_tmp)!=0);
float4 l9_546=(*sc_set2.UserUniforms).opacityTexBorderColor;
float l9_547=0.0;
bool l9_548=l9_545&&(!l9_543);
float l9_549=1.0;
float l9_550=l9_539.x;
int l9_551=l9_542.x;
if (l9_551==1)
{
l9_550=fract(l9_550);
}
else
{
if (l9_551==2)
{
float l9_552=fract(l9_550);
float l9_553=l9_550-l9_552;
float l9_554=step(0.25,fract(l9_553*0.5));
l9_550=mix(l9_552,1.0-l9_552,fast::clamp(l9_554,0.0,1.0));
}
}
float l9_555=l9_550;
l9_539.x=l9_555;
float l9_556=l9_539.y;
int l9_557=l9_542.y;
if (l9_557==1)
{
l9_556=fract(l9_556);
}
else
{
if (l9_557==2)
{
float l9_558=fract(l9_556);
float l9_559=l9_556-l9_558;
float l9_560=step(0.25,fract(l9_559*0.5));
l9_556=mix(l9_558,1.0-l9_558,fast::clamp(l9_560,0.0,1.0));
}
}
float l9_561=l9_556;
l9_539.y=l9_561;
if (l9_543)
{
bool l9_562=l9_545;
bool l9_563;
if (l9_562)
{
l9_563=l9_542.x==3;
}
else
{
l9_563=l9_562;
}
float l9_564=l9_539.x;
float l9_565=l9_544.x;
float l9_566=l9_544.z;
bool l9_567=l9_563;
float l9_568=l9_549;
float l9_569=fast::clamp(l9_564,l9_565,l9_566);
float l9_570=step(abs(l9_564-l9_569),9.9999997e-06);
l9_568*=(l9_570+((1.0-float(l9_567))*(1.0-l9_570)));
float l9_571=l9_569;
l9_549=l9_568;
l9_539.x=l9_571;
bool l9_572=l9_545;
bool l9_573;
if (l9_572)
{
l9_573=l9_542.y==3;
}
else
{
l9_573=l9_572;
}
float l9_574=l9_539.y;
float l9_575=l9_544.y;
float l9_576=l9_544.w;
bool l9_577=l9_573;
float l9_578=l9_549;
float l9_579=fast::clamp(l9_574,l9_575,l9_576);
float l9_580=step(abs(l9_574-l9_579),9.9999997e-06);
l9_578*=(l9_580+((1.0-float(l9_577))*(1.0-l9_580)));
float l9_581=l9_579;
l9_549=l9_578;
l9_539.y=l9_581;
}
float2 l9_582=l9_539;
bool l9_583=l9_540;
float3x3 l9_584=l9_541;
if (l9_583)
{
l9_582=float2((l9_584*float3(l9_582,1.0)).xy);
}
float2 l9_585=l9_582;
l9_539=l9_585;
float l9_586=l9_539.x;
int l9_587=l9_542.x;
bool l9_588=l9_548;
float l9_589=l9_549;
if ((l9_587==0)||(l9_587==3))
{
float l9_590=l9_586;
float l9_591=0.0;
float l9_592=1.0;
bool l9_593=l9_588;
float l9_594=l9_589;
float l9_595=fast::clamp(l9_590,l9_591,l9_592);
float l9_596=step(abs(l9_590-l9_595),9.9999997e-06);
l9_594*=(l9_596+((1.0-float(l9_593))*(1.0-l9_596)));
float l9_597=l9_595;
l9_589=l9_594;
l9_586=l9_597;
}
float l9_598=l9_586;
l9_549=l9_589;
l9_539.x=l9_598;
float l9_599=l9_539.y;
int l9_600=l9_542.y;
bool l9_601=l9_548;
float l9_602=l9_549;
if ((l9_600==0)||(l9_600==3))
{
float l9_603=l9_599;
float l9_604=0.0;
float l9_605=1.0;
bool l9_606=l9_601;
float l9_607=l9_602;
float l9_608=fast::clamp(l9_603,l9_604,l9_605);
float l9_609=step(abs(l9_603-l9_608),9.9999997e-06);
l9_607*=(l9_609+((1.0-float(l9_606))*(1.0-l9_609)));
float l9_610=l9_608;
l9_602=l9_607;
l9_599=l9_610;
}
float l9_611=l9_599;
l9_549=l9_602;
l9_539.y=l9_611;
float2 l9_612=l9_539;
int l9_613=l9_537;
int l9_614=l9_538;
float l9_615=l9_547;
float2 l9_616=l9_612;
int l9_617=l9_613;
int l9_618=l9_614;
float3 l9_619=float3(0.0);
if (l9_617==0)
{
l9_619=float3(l9_616,0.0);
}
else
{
if (l9_617==1)
{
l9_619=float3(l9_616.x,(l9_616.y*0.5)+(0.5-(float(l9_618)*0.5)),0.0);
}
else
{
l9_619=float3(l9_616,float(l9_618));
}
}
float3 l9_620=l9_619;
float3 l9_621=l9_620;
float4 l9_622=sc_set0.opacityTex.sample(sc_set0.opacityTexSmpSC,l9_621.xy,bias(l9_615));
float4 l9_623=l9_622;
if (l9_545)
{
l9_623=mix(l9_546,l9_623,float4(l9_549));
}
float4 l9_624=l9_623;
l9_530=l9_624;
float l9_625=0.0;
l9_625=l9_530.x;
float l9_626=0.0;
float l9_627=(*sc_set2.UserUniforms).opacityMul;
l9_626=l9_627;
float l9_628=0.0;
l9_628=l9_626;
float l9_629=0.0;
l9_629=l9_625*l9_628;
param_6=l9_629;
param_8=param_6;
}
else
{
param_8=param_7;
}
Result_N204=param_8;
float Output_N205=0.0;
Output_N205=Output_N168*Result_N204;
float Export_N158=0.0;
Export_N158=Output_N205;
float4 Value_N1=float4(0.0);
Value_N1=float4(Export_N385.xyz.x,Export_N385.xyz.y,Export_N385.xyz.z,Value_N1.w);
Value_N1.w=Export_N158;
FinalColor=Value_N1;
float param_10=FinalColor.w;
if (sc_BlendMode_tmp==8)
{
if (param_10<(*sc_set2.UserUniforms).alphaTestThreshold)
{
discard_fragment();
}
}
if ((int(ENABLE_STIPPLE_PATTERN_TEST_tmp)!=0))
{
float4 l9_630=gl_FragCoord;
float2 l9_631=floor(mod(l9_630.xy,float2(4.0)));
float l9_632=(mod(dot(l9_631,float2(4.0,1.0))*9.0,16.0)+1.0)/17.0;
if (param_10<l9_632)
{
discard_fragment();
}
}
if ((*sc_set2.sc_RTCasterUBO).sc_RayTracingCasterConfiguration.x!=0u)
{
float4 param_11=FinalColor;
if ((int(sc_RayTracingCasterForceOpaque_tmp)!=0))
{
param_11.w=1.0;
}
float4 l9_633=fast::max(param_11,float4(0.0));
float4 param_12=l9_633;
float4 l9_634=param_12;
param_12=sc_ApplyShadingRateSimulation(l9_634,gl_FragCoord);
if (sc_ShaderCacheConstant_tmp!=0)
{
param_12.x+=((*sc_set1.sc_CameraUBO).sc_UniformConstants.x*float(sc_ShaderCacheConstant_tmp));
}
out.sc_FragData0=param_12;
return out;
}
float4 param_13=FinalColor;
if ((int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
float4 l9_635=param_13;
float4 l9_636=l9_635;
float l9_637=1.0;
if ((((sc_BlendMode_tmp==0)||(sc_BlendMode_tmp==5))||(sc_BlendMode_tmp==14))||(sc_BlendMode_tmp==16))
{
l9_637=l9_636.w;
}
else
{
if (sc_BlendMode_tmp==4)
{
l9_637=fast::clamp(l9_636.w*2.0,0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==8)
{
l9_637=1.0;
}
else
{
if (sc_BlendMode_tmp==1)
{
l9_637=(1.0-dot(l9_636.xyz,float3(0.33333001)))*l9_636.w;
}
else
{
if (sc_BlendMode_tmp==10)
{
l9_637=(1.0-fast::clamp(dot(l9_636.xyz,float3(1.0)),0.0,1.0))*l9_636.w;
}
else
{
if (sc_BlendMode_tmp==9)
{
l9_637=fast::clamp(dot(l9_636.xyz,float3(1.0)),0.0,1.0)*l9_636.w;
}
else
{
if (sc_BlendMode_tmp==2)
{
l9_637=fast::clamp(dot(l9_636.xyz,float3(1.0)),0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==7)
{
l9_637=fast::clamp(dot(l9_636.xyz,float3(1.0)),0.0,1.0)*l9_636.w;
}
else
{
if (sc_BlendMode_tmp==3)
{
l9_637=dot(l9_636.xyz,float3(0.33333001))*l9_636.w;
}
else
{
if (sc_BlendMode_tmp==11)
{
l9_637=1.0-fast::clamp(dot(l9_636.xyz,float3(1.0)),0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==12)
{
l9_637=fast::clamp(dot(l9_636.xyz,float3(1.0)),0.0,1.0);
}
}
}
}
}
}
}
}
}
}
}
float l9_638=l9_637;
float l9_639=l9_638;
float l9_640=(*sc_set2.sc_DrawCallUBO).sc_ShadowDensity*l9_639;
float3 l9_641=mix((*sc_set2.sc_DrawCallUBO).sc_ShadowColor.xyz,(*sc_set2.sc_DrawCallUBO).sc_ShadowColor.xyz*l9_635.xyz,float3((*sc_set2.sc_DrawCallUBO).sc_ShadowColor.w));
float4 l9_642=float4(l9_641.x,l9_641.y,l9_641.z,l9_640);
param_13=l9_642;
}
else
{
if ((int(sc_RenderAlphaToColor_tmp)!=0))
{
param_13=float4(param_13.w);
}
else
{
if ((int(sc_BlendMode_Custom_tmp)!=0))
{
float4 l9_643=param_13;
float4 l9_644=float4(0.0);
float4 l9_645=float4(0.0);
if ((int(sc_FramebufferFetch_tmp)!=0))
{
float4 l9_646=out.sc_FragData0;
l9_645=l9_646;
}
else
{
float4 l9_647=gl_FragCoord;
float2 l9_648=l9_647.xy*(*sc_set1.sc_CameraUBO).sc_CurrentRenderTargetDims.zw;
float2 l9_649=l9_648;
float2 l9_650=float2(0.0);
if (sc_StereoRenderingMode_tmp==1)
{
int l9_651=1;
int l9_652=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_652=0;
}
else
{
l9_652=in.varStereoViewID;
}
int l9_653=l9_652;
int l9_654=l9_653;
float3 l9_655=float3(l9_649,0.0);
int l9_656=l9_651;
int l9_657=l9_654;
if (l9_656==1)
{
l9_655.y=((2.0*l9_655.y)+float(l9_657))-1.0;
}
float2 l9_658=l9_655.xy;
l9_650=l9_658;
}
else
{
l9_650=l9_649;
}
float2 l9_659=l9_650;
float2 l9_660=l9_659;
float2 l9_661=l9_660;
float2 l9_662=l9_661;
float l9_663=0.0;
int l9_664;
if ((int(sc_ScreenTextureHasSwappedViews_tmp)!=0))
{
int l9_665=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_665=0;
}
else
{
l9_665=in.varStereoViewID;
}
int l9_666=l9_665;
l9_664=1-l9_666;
}
else
{
int l9_667=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_667=0;
}
else
{
l9_667=in.varStereoViewID;
}
int l9_668=l9_667;
l9_664=l9_668;
}
int l9_669=l9_664;
float2 l9_670=l9_662;
int l9_671=sc_ScreenTextureLayout_tmp;
int l9_672=l9_669;
float l9_673=l9_663;
float2 l9_674=l9_670;
int l9_675=l9_671;
int l9_676=l9_672;
float3 l9_677=float3(0.0);
if (l9_675==0)
{
l9_677=float3(l9_674,0.0);
}
else
{
if (l9_675==1)
{
l9_677=float3(l9_674.x,(l9_674.y*0.5)+(0.5-(float(l9_676)*0.5)),0.0);
}
else
{
l9_677=float3(l9_674,float(l9_676));
}
}
float3 l9_678=l9_677;
float3 l9_679=l9_678;
float4 l9_680=sc_set0.sc_ScreenTexture.sample(sc_set0.sc_ScreenTextureSmpSC,l9_679.xy,bias(l9_673));
float4 l9_681=l9_680;
float4 l9_682=l9_681;
l9_645=l9_682;
}
float4 l9_683=l9_645;
float3 l9_684=l9_683.xyz;
float3 l9_685=l9_684;
float3 l9_686=l9_643.xyz;
float3 l9_687=definedBlend(l9_685,l9_686,in.varStereoViewID,(*sc_set2.UserUniforms),sc_set0.intensityTexture,sc_set0.intensityTextureSmpSC);
l9_644=float4(l9_687.x,l9_687.y,l9_687.z,l9_644.w);
float3 l9_688=mix(l9_684,l9_644.xyz,float3(l9_643.w));
l9_644=float4(l9_688.x,l9_688.y,l9_688.z,l9_644.w);
l9_644.w=1.0;
float4 l9_689=l9_644;
param_13=l9_689;
}
else
{
if ((int(sc_Voxelization_tmp)!=0))
{
float4 l9_690=float4(in.varScreenPos.xyz,1.0);
param_13=l9_690;
}
else
{
if ((int(sc_OutputBounds_tmp)!=0))
{
float4 l9_691=gl_FragCoord;
float l9_692=fast::clamp(abs(l9_691.z),0.0,1.0);
float4 l9_693=float4(l9_692,1.0-l9_692,1.0,1.0);
param_13=l9_693;
}
else
{
float4 l9_694=param_13;
float4 l9_695=float4(0.0);
if (sc_BlendMode_tmp==10)
{
l9_695=float4(mix(float3(1.0),l9_694.xyz,float3(l9_694.w)),l9_694.w);
}
else
{
if ((sc_BlendMode_tmp==3)||(sc_BlendMode_tmp==16))
{
float l9_696=l9_694.w;
if (sc_BlendMode_tmp==16)
{
l9_696=fast::clamp(l9_696,0.0,1.0);
}
l9_695=float4(l9_694.xyz*l9_696,l9_696);
}
else
{
l9_695=l9_694;
}
}
float4 l9_697=l9_695;
param_13=l9_697;
}
}
}
}
}
float4 l9_698=param_13;
FinalColor=l9_698;
if ((*sc_set2.UserUniforms).PreviewEnabled==1)
{
if (PreviewInfo.Saved)
{
FinalColor=float4(PreviewInfo.Color);
}
else
{
FinalColor=float4(0.0);
}
}
float4 l9_699=float4(0.0);
float4 Cost=l9_699;
if (Cost.w>0.0)
{
FinalColor=Cost;
}
FinalColor=fast::max(FinalColor,float4(0.0));
float4 param_14=FinalColor;
FinalColor=sc_OutputMotionVectorIfNeeded(param_14,in.varPosAndMotion,in.varNormalAndMotion);
float4 param_15=FinalColor;
float4 l9_700=param_15;
float4 l9_701=l9_700;
l9_700=sc_ApplyShadingRateSimulation(l9_701,gl_FragCoord);
if (sc_ShaderCacheConstant_tmp!=0)
{
l9_700.x+=((*sc_set1.sc_CameraUBO).sc_UniformConstants.x*float(sc_ShaderCacheConstant_tmp));
}
out.sc_FragData0=l9_700;
return out;
}
} // FRAGMENT SHADER
