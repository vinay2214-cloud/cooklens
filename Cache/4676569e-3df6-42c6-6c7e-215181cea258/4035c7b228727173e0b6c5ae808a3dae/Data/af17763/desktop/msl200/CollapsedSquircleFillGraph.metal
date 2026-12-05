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
constant bool ENABLE_STIPPLE_PATTERN_TEST [[function_constant(0)]];
constant bool ENABLE_STIPPLE_PATTERN_TEST_tmp = is_function_constant_defined(ENABLE_STIPPLE_PATTERN_TEST) ? ENABLE_STIPPLE_PATTERN_TEST : false;
constant bool SC_USE_CLAMP_TO_BORDER_backgroundTexture [[function_constant(1)]];
constant bool SC_USE_CLAMP_TO_BORDER_backgroundTexture_tmp = is_function_constant_defined(SC_USE_CLAMP_TO_BORDER_backgroundTexture) ? SC_USE_CLAMP_TO_BORDER_backgroundTexture : false;
constant bool SC_USE_CLAMP_TO_BORDER_intensityTexture [[function_constant(2)]];
constant bool SC_USE_CLAMP_TO_BORDER_intensityTexture_tmp = is_function_constant_defined(SC_USE_CLAMP_TO_BORDER_intensityTexture) ? SC_USE_CLAMP_TO_BORDER_intensityTexture : false;
constant bool SC_USE_UV_MIN_MAX_backgroundTexture [[function_constant(3)]];
constant bool SC_USE_UV_MIN_MAX_backgroundTexture_tmp = is_function_constant_defined(SC_USE_UV_MIN_MAX_backgroundTexture) ? SC_USE_UV_MIN_MAX_backgroundTexture : false;
constant bool SC_USE_UV_MIN_MAX_intensityTexture [[function_constant(4)]];
constant bool SC_USE_UV_MIN_MAX_intensityTexture_tmp = is_function_constant_defined(SC_USE_UV_MIN_MAX_intensityTexture) ? SC_USE_UV_MIN_MAX_intensityTexture : false;
constant bool SC_USE_UV_TRANSFORM_backgroundTexture [[function_constant(5)]];
constant bool SC_USE_UV_TRANSFORM_backgroundTexture_tmp = is_function_constant_defined(SC_USE_UV_TRANSFORM_backgroundTexture) ? SC_USE_UV_TRANSFORM_backgroundTexture : false;
constant bool SC_USE_UV_TRANSFORM_intensityTexture [[function_constant(6)]];
constant bool SC_USE_UV_TRANSFORM_intensityTexture_tmp = is_function_constant_defined(SC_USE_UV_TRANSFORM_intensityTexture) ? SC_USE_UV_TRANSFORM_intensityTexture : false;
constant bool backgroundTextureHasSwappedViews [[function_constant(7)]];
constant bool backgroundTextureHasSwappedViews_tmp = is_function_constant_defined(backgroundTextureHasSwappedViews) ? backgroundTextureHasSwappedViews : false;
constant bool intensityTextureHasSwappedViews [[function_constant(8)]];
constant bool intensityTextureHasSwappedViews_tmp = is_function_constant_defined(intensityTextureHasSwappedViews) ? intensityTextureHasSwappedViews : false;
constant bool sc_BlendMode_Custom [[function_constant(9)]];
constant bool sc_BlendMode_Custom_tmp = is_function_constant_defined(sc_BlendMode_Custom) ? sc_BlendMode_Custom : false;
constant bool sc_DepthOnly [[function_constant(10)]];
constant bool sc_DepthOnly_tmp = is_function_constant_defined(sc_DepthOnly) ? sc_DepthOnly : false;
constant bool sc_FramebufferFetch [[function_constant(11)]];
constant bool sc_FramebufferFetch_tmp = is_function_constant_defined(sc_FramebufferFetch) ? sc_FramebufferFetch : false;
constant bool sc_MotionVectorsPass [[function_constant(12)]];
constant bool sc_MotionVectorsPass_tmp = is_function_constant_defined(sc_MotionVectorsPass) ? sc_MotionVectorsPass : false;
constant bool sc_OutputBounds [[function_constant(13)]];
constant bool sc_OutputBounds_tmp = is_function_constant_defined(sc_OutputBounds) ? sc_OutputBounds : false;
constant bool sc_ProjectiveShadowsCaster [[function_constant(14)]];
constant bool sc_ProjectiveShadowsCaster_tmp = is_function_constant_defined(sc_ProjectiveShadowsCaster) ? sc_ProjectiveShadowsCaster : false;
constant bool sc_RenderAlphaToColor [[function_constant(15)]];
constant bool sc_RenderAlphaToColor_tmp = is_function_constant_defined(sc_RenderAlphaToColor) ? sc_RenderAlphaToColor : false;
constant bool sc_ScreenTextureHasSwappedViews [[function_constant(16)]];
constant bool sc_ScreenTextureHasSwappedViews_tmp = is_function_constant_defined(sc_ScreenTextureHasSwappedViews) ? sc_ScreenTextureHasSwappedViews : false;
constant bool sc_TAAEnabled [[function_constant(17)]];
constant bool sc_TAAEnabled_tmp = is_function_constant_defined(sc_TAAEnabled) ? sc_TAAEnabled : false;
constant bool sc_VertexBlendingUseNormals [[function_constant(18)]];
constant bool sc_VertexBlendingUseNormals_tmp = is_function_constant_defined(sc_VertexBlendingUseNormals) ? sc_VertexBlendingUseNormals : false;
constant bool sc_VertexBlending [[function_constant(19)]];
constant bool sc_VertexBlending_tmp = is_function_constant_defined(sc_VertexBlending) ? sc_VertexBlending : false;
constant bool sc_Voxelization [[function_constant(20)]];
constant bool sc_Voxelization_tmp = is_function_constant_defined(sc_Voxelization) ? sc_Voxelization : false;
constant int SC_SOFTWARE_WRAP_MODE_U_backgroundTexture [[function_constant(21)]];
constant int SC_SOFTWARE_WRAP_MODE_U_backgroundTexture_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_U_backgroundTexture) ? SC_SOFTWARE_WRAP_MODE_U_backgroundTexture : -1;
constant int SC_SOFTWARE_WRAP_MODE_U_intensityTexture [[function_constant(22)]];
constant int SC_SOFTWARE_WRAP_MODE_U_intensityTexture_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_U_intensityTexture) ? SC_SOFTWARE_WRAP_MODE_U_intensityTexture : -1;
constant int SC_SOFTWARE_WRAP_MODE_V_backgroundTexture [[function_constant(23)]];
constant int SC_SOFTWARE_WRAP_MODE_V_backgroundTexture_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_V_backgroundTexture) ? SC_SOFTWARE_WRAP_MODE_V_backgroundTexture : -1;
constant int SC_SOFTWARE_WRAP_MODE_V_intensityTexture [[function_constant(24)]];
constant int SC_SOFTWARE_WRAP_MODE_V_intensityTexture_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_V_intensityTexture) ? SC_SOFTWARE_WRAP_MODE_V_intensityTexture : -1;
constant int backgroundTextureLayout [[function_constant(25)]];
constant int backgroundTextureLayout_tmp = is_function_constant_defined(backgroundTextureLayout) ? backgroundTextureLayout : 0;
constant int intensityTextureLayout [[function_constant(26)]];
constant int intensityTextureLayout_tmp = is_function_constant_defined(intensityTextureLayout) ? intensityTextureLayout : 0;
constant int sc_BlendMode [[function_constant(27)]];
constant int sc_BlendMode_tmp = is_function_constant_defined(sc_BlendMode) ? sc_BlendMode : 0;
constant int sc_DepthBufferMode [[function_constant(28)]];
constant int sc_DepthBufferMode_tmp = is_function_constant_defined(sc_DepthBufferMode) ? sc_DepthBufferMode : 0;
constant int sc_RenderingSpace [[function_constant(29)]];
constant int sc_RenderingSpace_tmp = is_function_constant_defined(sc_RenderingSpace) ? sc_RenderingSpace : -1;
constant int sc_ScreenTextureLayout [[function_constant(30)]];
constant int sc_ScreenTextureLayout_tmp = is_function_constant_defined(sc_ScreenTextureLayout) ? sc_ScreenTextureLayout : 0;
constant int sc_ShaderCacheConstant [[function_constant(31)]];
constant int sc_ShaderCacheConstant_tmp = is_function_constant_defined(sc_ShaderCacheConstant) ? sc_ShaderCacheConstant : 0;
constant int sc_SimulatedShadingRate [[function_constant(32)]];
constant int sc_SimulatedShadingRate_tmp = is_function_constant_defined(sc_SimulatedShadingRate) ? sc_SimulatedShadingRate : 0;
constant int sc_SkinBonesCount [[function_constant(33)]];
constant int sc_SkinBonesCount_tmp = is_function_constant_defined(sc_SkinBonesCount) ? sc_SkinBonesCount : 0;
constant int sc_SoftwareBlendMode [[function_constant(34)]];
constant int sc_SoftwareBlendMode_tmp = is_function_constant_defined(sc_SoftwareBlendMode) ? sc_SoftwareBlendMode : 0;
constant int sc_StereoRenderingMode [[function_constant(35)]];
constant int sc_StereoRenderingMode_tmp = is_function_constant_defined(sc_StereoRenderingMode) ? sc_StereoRenderingMode : 0;
constant int sc_StereoRendering_IsClipDistanceEnabled [[function_constant(36)]];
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
struct ssGlobals
{
float gTimeElapsed;
float gTimeDelta;
float gTimeElapsedShifted;
float3 VertexTangent_WorldSpace;
float3 VertexNormal_WorldSpace;
float3 VertexBinormal_WorldSpace;
float3 SurfacePosition_ObjectSpaceBlendedAndSkinned;
float4 VertexColor;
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
float2 size;
float cornerRadius;
float borderSize;
float border;
float2 uvSize;
float3x3 backgroundTextureTransform;
float4 backgroundTextureUvMinMax;
float4 backgroundTextureBorderColor;
float useTexture;
float2 textureMode;
float textureWrap;
float4 backgroundColor;
float4 colors[6];
float percents[6];
float stops;
float linearGradientStart;
float linearGradientLength;
float sinLinearGradientAngle;
float cosLinearGradientAngle;
float2 gradientStartPosition;
float radialGradientLength;
float gradientType;
float opacityFactor;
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
struct ssPreviewInfo
{
float4 Color;
bool Saved;
};
struct sc_Set0
{
texture2d<float> backgroundTexture [[id(0)]];
texture2d<float> intensityTexture [[id(1)]];
texture2d<float> sc_ScreenTexture [[id(13)]];
sampler backgroundTextureSmpSC [[id(19)]];
sampler intensityTextureSmpSC [[id(20)]];
sampler sc_ScreenTextureSmpSC [[id(25)]];
};
struct sc_Set1
{
constant sc_CameraUBO_obj* sc_CameraUBO [[id(1)]];
};
struct sc_Set2
{
constant userUniformsObj* UserUniforms [[id(0)]];
constant sc_DrawCallUBO_obj* sc_DrawCallUBO [[id(3)]];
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
float4 varColor [[user(locn10)]];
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
vertex main_vert_out main_vert(main_vert_in in [[stage_in]],constant sc_Set0& sc_set0 [[buffer(0)]],constant sc_Set1& sc_set1 [[buffer(1)]],constant sc_Set2& sc_set2 [[buffer(2)]],uint gl_InstanceIndex [[instance_id]])
{
main_vert_out out={};
float2 N0_size=float2(0.0);
float N0_cornerRadius=0.0;
float3 N0_newPos=float3(0.0);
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
sc_Vertex_t param=l9_1;
if ((int(sc_Voxelization_tmp)!=0))
{
sc_Vertex_t l9_2=param;
param=l9_2;
}
sc_Vertex_t l9_3=param;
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
param=l9_3;
sc_Vertex_t l9_52=param;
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
param=l9_52;
if (sc_RenderingSpace_tmp==3)
{
out.varPosAndMotion=float4(float3(0.0).x,float3(0.0).y,float3(0.0).z,out.varPosAndMotion.w);
out.varNormalAndMotion=float4(param.normal.x,param.normal.y,param.normal.z,out.varNormalAndMotion.w);
out.varTangent=float4(param.tangent.x,param.tangent.y,param.tangent.z,out.varTangent.w);
}
else
{
if (sc_RenderingSpace_tmp==4)
{
out.varPosAndMotion=float4(float3(0.0).x,float3(0.0).y,float3(0.0).z,out.varPosAndMotion.w);
out.varNormalAndMotion=float4(param.normal.x,param.normal.y,param.normal.z,out.varNormalAndMotion.w);
out.varTangent=float4(param.tangent.x,param.tangent.y,param.tangent.z,out.varTangent.w);
}
else
{
if (sc_RenderingSpace_tmp==2)
{
out.varPosAndMotion=float4(param.position.xyz.x,param.position.xyz.y,param.position.xyz.z,out.varPosAndMotion.w);
out.varNormalAndMotion=float4(param.normal.x,param.normal.y,param.normal.z,out.varNormalAndMotion.w);
out.varTangent=float4(param.tangent.x,param.tangent.y,param.tangent.z,out.varTangent.w);
}
else
{
if (sc_RenderingSpace_tmp==1)
{
float3 l9_152=((*sc_set2.sc_DrawCallUBO).sc_ModelMatrix*param.position).xyz;
out.varPosAndMotion=float4(l9_152.x,l9_152.y,l9_152.z,out.varPosAndMotion.w);
float3 l9_153=(*sc_set2.sc_DrawCallUBO).sc_NormalMatrix*param.normal;
out.varNormalAndMotion=float4(l9_153.x,l9_153.y,l9_153.z,out.varNormalAndMotion.w);
float3 l9_154=(*sc_set2.sc_DrawCallUBO).sc_NormalMatrix*param.tangent;
out.varTangent=float4(l9_154.x,l9_154.y,l9_154.z,out.varTangent.w);
}
}
}
}
if ((*sc_set2.UserUniforms).PreviewEnabled==1)
{
param.texture0.x=1.0-param.texture0.x;
}
out.varColor=in.color;
sc_Vertex_t v=param;
ssGlobals Globals;
Globals.gTimeElapsed=(*sc_set1.sc_CameraUBO).sc_Time.x;
Globals.gTimeDelta=(*sc_set1.sc_CameraUBO).sc_Time.y;
Globals.VertexTangent_WorldSpace=out.varTangent.xyz;
Globals.VertexNormal_WorldSpace=out.varNormalAndMotion.xyz;
Globals.VertexBinormal_WorldSpace=cross(Globals.VertexNormal_WorldSpace,Globals.VertexTangent_WorldSpace)*out.varTangent.w;
Globals.SurfacePosition_ObjectSpaceBlendedAndSkinned=((*sc_set2.sc_DrawCallUBO).sc_ModelMatrixInverse*float4(out.varPosAndMotion.xyz,1.0)).xyz;
Globals.VertexColor=out.varColor;
float3 WorldPosition=out.varPosAndMotion.xyz;
float3 WorldNormal=out.varNormalAndMotion.xyz;
float3 WorldTangent=out.varTangent.xyz;
float2 Output_N2=float2(0.0);
float2 param_1=(*sc_set2.UserUniforms).size;
Output_N2=param_1;
float Output_N3=0.0;
float param_2=(*sc_set2.UserUniforms).cornerRadius;
Output_N3=param_2;
float3 newPos_N0=float3(0.0);
float2 param_3=Output_N2;
float param_4=Output_N3;
ssGlobals param_6=Globals;
ssGlobals tempGlobals=param_6;
float3 param_5=float3(0.0);
N0_size=param_3;
N0_cornerRadius=param_4;
float3 l9_155=tempGlobals.SurfacePosition_ObjectSpaceBlendedAndSkinned;
float3 l9_156=l9_155;
float4 l9_157=tempGlobals.VertexColor;
float4 l9_158=l9_157;
float l9_159=(step(0.5,l9_158.x)-0.5)*2.0;
float l9_160=(step(0.5,l9_158.y)-0.5)*2.0;
float2 l9_161=float2(l9_159,l9_160);
float l9_162=l9_158.x;
float l9_163=1.0-l9_162;
float l9_164=l9_158.y;
float l9_165=1.0-l9_164;
float4 l9_166=float4(l9_162*l9_164,l9_162*l9_165,l9_163*l9_164,l9_163*l9_165);
float4 l9_167=float4(N0_cornerRadius);
float l9_168=dot(l9_167,l9_166);
float l9_169=fast::min(l9_168,fast::min(N0_size.x,N0_size.y));
float2 l9_170=N0_size*0.5;
float2 l9_171=(l9_170-float2(l9_169))*l9_161;
float3 l9_172=l9_156*l9_169;
N0_newPos=float3(l9_171+l9_172.xy,0.0);
param_5=N0_newPos;
newPos_N0=param_5;
float3 VectorOut_N9=float3(0.0);
float3 param_7=newPos_N0;
float4x4 l9_173=float4x4(float4(1.0,0.0,0.0,0.0),float4(0.0,1.0,0.0,0.0),float4(0.0,0.0,1.0,0.0),float4(0.0,0.0,0.0,1.0));
l9_173=(*sc_set2.sc_DrawCallUBO).sc_ModelMatrix*l9_173;
float3 param_8=(l9_173*float4(param_7,1.0)).xyz;
VectorOut_N9=param_8;
WorldPosition=VectorOut_N9;
if ((*sc_set2.UserUniforms).PreviewEnabled==1)
{
WorldPosition=out.varPosAndMotion.xyz;
WorldNormal=out.varNormalAndMotion.xyz;
WorldTangent=out.varTangent.xyz;
}
sc_Vertex_t param_9=v;
float3 param_10=WorldPosition;
float3 param_11=WorldNormal;
float3 param_12=WorldTangent;
float4 param_13=v.position;
out.varPosAndMotion=float4(param_10.x,param_10.y,param_10.z,out.varPosAndMotion.w);
float3 l9_174=normalize(param_11);
out.varNormalAndMotion=float4(l9_174.x,l9_174.y,l9_174.z,out.varNormalAndMotion.w);
float3 l9_175=normalize(param_12);
out.varTangent=float4(l9_175.x,l9_175.y,l9_175.z,out.varTangent.w);
out.varTangent.w=in.tangent.w;
float4 l9_176=float4(0.0);
if (sc_RenderingSpace_tmp==3)
{
l9_176=param_13;
}
else
{
if (sc_RenderingSpace_tmp==4)
{
int l9_177=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_177=0;
}
else
{
l9_177=gl_InstanceIndex%2;
}
int l9_178=l9_177;
l9_176=(((*sc_set1.sc_CameraUBO).sc_ViewMatrixArray[l9_178]*(*sc_set2.sc_DrawCallUBO).sc_ModelMatrix)*param_9.position)*float4(1.0/(*sc_set1.sc_CameraUBO).sc_Camera.aspect,1.0,1.0,1.0);
}
else
{
if (sc_RenderingSpace_tmp==2)
{
int l9_179=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_179=0;
}
else
{
l9_179=gl_InstanceIndex%2;
}
int l9_180=l9_179;
l9_176=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_180]*float4(out.varPosAndMotion.xyz,1.0);
}
else
{
if (sc_RenderingSpace_tmp==1)
{
int l9_181=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_181=0;
}
else
{
l9_181=gl_InstanceIndex%2;
}
int l9_182=l9_181;
l9_176=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_182]*float4(out.varPosAndMotion.xyz,1.0);
}
}
}
}
out.varTex01=float4(param_9.texture0,param_9.texture1);
float4 l9_183=l9_176;
if (sc_DepthBufferMode_tmp==1)
{
int l9_184=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_184=0;
}
else
{
l9_184=gl_InstanceIndex%2;
}
int l9_185=l9_184;
if ((*sc_set1.sc_CameraUBO).sc_ProjectionMatrixArray[l9_185][2].w!=0.0)
{
float l9_186=2.0/log2((*sc_set1.sc_CameraUBO).sc_Camera.clipPlanes.y+1.0);
l9_183.z=((log2(fast::max((*sc_set1.sc_CameraUBO).sc_Camera.clipPlanes.x,1.0+l9_183.w))*l9_186)-1.0)*l9_183.w;
}
}
float4 l9_187=l9_183;
l9_176=l9_187;
float4 l9_188=l9_176;
if ((int(sc_TAAEnabled_tmp)!=0))
{
float2 l9_189=l9_188.xy+((*sc_set2.UserUniforms).sc_TAAJitterOffset*l9_188.w);
l9_188=float4(l9_189.x,l9_189.y,l9_188.z,l9_188.w);
}
float4 l9_190=l9_188;
l9_176=l9_190;
float4 l9_191=l9_176;
sc_SetClipPosition(l9_191,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
if ((int(sc_Voxelization_tmp)!=0))
{
sc_Vertex_t l9_192=param_9;
sc_Vertex_t l9_193=l9_192;
if ((int(sc_VertexBlending_tmp)!=0))
{
if ((int(sc_VertexBlendingUseNormals_tmp)!=0))
{
sc_Vertex_t l9_194=l9_193;
float3 l9_195=in.blendShape0Pos;
float3 l9_196=in.blendShape0Normal;
float l9_197=(*sc_set2.sc_DrawCallUBO).weights0.x;
sc_Vertex_t l9_198=l9_194;
float3 l9_199=l9_195;
float l9_200=l9_197;
float3 l9_201=l9_198.position.xyz+(l9_199*l9_200);
l9_198.position=float4(l9_201.x,l9_201.y,l9_201.z,l9_198.position.w);
l9_194=l9_198;
l9_194.normal+=(l9_196*l9_197);
l9_193=l9_194;
sc_Vertex_t l9_202=l9_193;
float3 l9_203=in.blendShape1Pos;
float3 l9_204=in.blendShape1Normal;
float l9_205=(*sc_set2.sc_DrawCallUBO).weights0.y;
sc_Vertex_t l9_206=l9_202;
float3 l9_207=l9_203;
float l9_208=l9_205;
float3 l9_209=l9_206.position.xyz+(l9_207*l9_208);
l9_206.position=float4(l9_209.x,l9_209.y,l9_209.z,l9_206.position.w);
l9_202=l9_206;
l9_202.normal+=(l9_204*l9_205);
l9_193=l9_202;
sc_Vertex_t l9_210=l9_193;
float3 l9_211=in.blendShape2Pos;
float3 l9_212=in.blendShape2Normal;
float l9_213=(*sc_set2.sc_DrawCallUBO).weights0.z;
sc_Vertex_t l9_214=l9_210;
float3 l9_215=l9_211;
float l9_216=l9_213;
float3 l9_217=l9_214.position.xyz+(l9_215*l9_216);
l9_214.position=float4(l9_217.x,l9_217.y,l9_217.z,l9_214.position.w);
l9_210=l9_214;
l9_210.normal+=(l9_212*l9_213);
l9_193=l9_210;
}
else
{
sc_Vertex_t l9_218=l9_193;
float3 l9_219=in.blendShape0Pos;
float l9_220=(*sc_set2.sc_DrawCallUBO).weights0.x;
float3 l9_221=l9_218.position.xyz+(l9_219*l9_220);
l9_218.position=float4(l9_221.x,l9_221.y,l9_221.z,l9_218.position.w);
l9_193=l9_218;
sc_Vertex_t l9_222=l9_193;
float3 l9_223=in.blendShape1Pos;
float l9_224=(*sc_set2.sc_DrawCallUBO).weights0.y;
float3 l9_225=l9_222.position.xyz+(l9_223*l9_224);
l9_222.position=float4(l9_225.x,l9_225.y,l9_225.z,l9_222.position.w);
l9_193=l9_222;
sc_Vertex_t l9_226=l9_193;
float3 l9_227=in.blendShape2Pos;
float l9_228=(*sc_set2.sc_DrawCallUBO).weights0.z;
float3 l9_229=l9_226.position.xyz+(l9_227*l9_228);
l9_226.position=float4(l9_229.x,l9_229.y,l9_229.z,l9_226.position.w);
l9_193=l9_226;
sc_Vertex_t l9_230=l9_193;
float3 l9_231=in.blendShape3Pos;
float l9_232=(*sc_set2.sc_DrawCallUBO).weights0.w;
float3 l9_233=l9_230.position.xyz+(l9_231*l9_232);
l9_230.position=float4(l9_233.x,l9_233.y,l9_233.z,l9_230.position.w);
l9_193=l9_230;
sc_Vertex_t l9_234=l9_193;
float3 l9_235=in.blendShape4Pos;
float l9_236=(*sc_set2.sc_DrawCallUBO).weights1.x;
float3 l9_237=l9_234.position.xyz+(l9_235*l9_236);
l9_234.position=float4(l9_237.x,l9_237.y,l9_237.z,l9_234.position.w);
l9_193=l9_234;
sc_Vertex_t l9_238=l9_193;
float3 l9_239=in.blendShape5Pos;
float l9_240=(*sc_set2.sc_DrawCallUBO).weights1.y;
float3 l9_241=l9_238.position.xyz+(l9_239*l9_240);
l9_238.position=float4(l9_241.x,l9_241.y,l9_241.z,l9_238.position.w);
l9_193=l9_238;
}
}
l9_192=l9_193;
sc_Vertex_t l9_242=l9_192;
float4 l9_243=l9_242.position;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_244=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_244=float4(1.0,fract(in.boneData.yzw));
l9_244.x-=dot(l9_244.yzw,float3(1.0));
}
float4 l9_245=l9_244;
float4 l9_246=l9_245;
int l9_247=int(in.boneData.x);
int l9_248=int(in.boneData.y);
int l9_249=int(in.boneData.z);
int l9_250=int(in.boneData.w);
int l9_251=l9_247;
float4 l9_252=l9_243;
float3 l9_253=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_254=l9_251;
float4 l9_255=(*sc_set2.sc_BonesUBO).sc_Bones[l9_254].boneMatrix[0];
float4 l9_256=(*sc_set2.sc_BonesUBO).sc_Bones[l9_254].boneMatrix[1];
float4 l9_257=(*sc_set2.sc_BonesUBO).sc_Bones[l9_254].boneMatrix[2];
float4 l9_258[3];
l9_258[0]=l9_255;
l9_258[1]=l9_256;
l9_258[2]=l9_257;
l9_253=float3(dot(l9_252,l9_258[0]),dot(l9_252,l9_258[1]),dot(l9_252,l9_258[2]));
}
else
{
l9_253=l9_252.xyz;
}
float3 l9_259=l9_253;
float3 l9_260=l9_259;
float l9_261=l9_246.x;
int l9_262=l9_248;
float4 l9_263=l9_243;
float3 l9_264=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_265=l9_262;
float4 l9_266=(*sc_set2.sc_BonesUBO).sc_Bones[l9_265].boneMatrix[0];
float4 l9_267=(*sc_set2.sc_BonesUBO).sc_Bones[l9_265].boneMatrix[1];
float4 l9_268=(*sc_set2.sc_BonesUBO).sc_Bones[l9_265].boneMatrix[2];
float4 l9_269[3];
l9_269[0]=l9_266;
l9_269[1]=l9_267;
l9_269[2]=l9_268;
l9_264=float3(dot(l9_263,l9_269[0]),dot(l9_263,l9_269[1]),dot(l9_263,l9_269[2]));
}
else
{
l9_264=l9_263.xyz;
}
float3 l9_270=l9_264;
float3 l9_271=l9_270;
float l9_272=l9_246.y;
int l9_273=l9_249;
float4 l9_274=l9_243;
float3 l9_275=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_276=l9_273;
float4 l9_277=(*sc_set2.sc_BonesUBO).sc_Bones[l9_276].boneMatrix[0];
float4 l9_278=(*sc_set2.sc_BonesUBO).sc_Bones[l9_276].boneMatrix[1];
float4 l9_279=(*sc_set2.sc_BonesUBO).sc_Bones[l9_276].boneMatrix[2];
float4 l9_280[3];
l9_280[0]=l9_277;
l9_280[1]=l9_278;
l9_280[2]=l9_279;
l9_275=float3(dot(l9_274,l9_280[0]),dot(l9_274,l9_280[1]),dot(l9_274,l9_280[2]));
}
else
{
l9_275=l9_274.xyz;
}
float3 l9_281=l9_275;
float3 l9_282=l9_281;
float l9_283=l9_246.z;
int l9_284=l9_250;
float4 l9_285=l9_243;
float3 l9_286=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_287=l9_284;
float4 l9_288=(*sc_set2.sc_BonesUBO).sc_Bones[l9_287].boneMatrix[0];
float4 l9_289=(*sc_set2.sc_BonesUBO).sc_Bones[l9_287].boneMatrix[1];
float4 l9_290=(*sc_set2.sc_BonesUBO).sc_Bones[l9_287].boneMatrix[2];
float4 l9_291[3];
l9_291[0]=l9_288;
l9_291[1]=l9_289;
l9_291[2]=l9_290;
l9_286=float3(dot(l9_285,l9_291[0]),dot(l9_285,l9_291[1]),dot(l9_285,l9_291[2]));
}
else
{
l9_286=l9_285.xyz;
}
float3 l9_292=l9_286;
float3 l9_293=(((l9_260*l9_261)+(l9_271*l9_272))+(l9_282*l9_283))+(l9_292*l9_246.w);
l9_243=float4(l9_293.x,l9_293.y,l9_293.z,l9_243.w);
}
l9_242.position=l9_243;
float3 l9_294=l9_242.normal;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_295=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_295=float4(1.0,fract(in.boneData.yzw));
l9_295.x-=dot(l9_295.yzw,float3(1.0));
}
float4 l9_296=l9_295;
float4 l9_297=l9_296;
int l9_298=int(in.boneData.x);
int l9_299=int(in.boneData.y);
int l9_300=int(in.boneData.z);
int l9_301=int(in.boneData.w);
int l9_302=l9_298;
float3x3 l9_303=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_302].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_302].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_302].normalMatrix[2].xyz));
float3x3 l9_304=l9_303;
float3x3 l9_305=l9_304;
int l9_306=l9_299;
float3x3 l9_307=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_306].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_306].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_306].normalMatrix[2].xyz));
float3x3 l9_308=l9_307;
float3x3 l9_309=l9_308;
int l9_310=l9_300;
float3x3 l9_311=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_310].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_310].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_310].normalMatrix[2].xyz));
float3x3 l9_312=l9_311;
float3x3 l9_313=l9_312;
int l9_314=l9_301;
float3x3 l9_315=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_314].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_314].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_314].normalMatrix[2].xyz));
float3x3 l9_316=l9_315;
float3x3 l9_317=l9_316;
l9_294=((((l9_305*l9_294)*l9_297.x)+((l9_309*l9_294)*l9_297.y))+((l9_313*l9_294)*l9_297.z))+((l9_317*l9_294)*l9_297.w);
}
l9_242.normal=l9_294;
float3 l9_318=l9_242.tangent;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_319=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_319=float4(1.0,fract(in.boneData.yzw));
l9_319.x-=dot(l9_319.yzw,float3(1.0));
}
float4 l9_320=l9_319;
float4 l9_321=l9_320;
int l9_322=int(in.boneData.x);
int l9_323=int(in.boneData.y);
int l9_324=int(in.boneData.z);
int l9_325=int(in.boneData.w);
int l9_326=l9_322;
float3x3 l9_327=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_326].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_326].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_326].normalMatrix[2].xyz));
float3x3 l9_328=l9_327;
float3x3 l9_329=l9_328;
int l9_330=l9_323;
float3x3 l9_331=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_330].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_330].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_330].normalMatrix[2].xyz));
float3x3 l9_332=l9_331;
float3x3 l9_333=l9_332;
int l9_334=l9_324;
float3x3 l9_335=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_334].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_334].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_334].normalMatrix[2].xyz));
float3x3 l9_336=l9_335;
float3x3 l9_337=l9_336;
int l9_338=l9_325;
float3x3 l9_339=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_338].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_338].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_338].normalMatrix[2].xyz));
float3x3 l9_340=l9_339;
float3x3 l9_341=l9_340;
l9_318=((((l9_329*l9_318)*l9_321.x)+((l9_333*l9_318)*l9_321.y))+((l9_337*l9_318)*l9_321.z))+((l9_341*l9_318)*l9_321.w);
}
l9_242.tangent=l9_318;
l9_192=l9_242;
float l9_342=(*sc_set2.UserUniforms).voxelization_params_0.y;
float l9_343=(*sc_set2.UserUniforms).voxelization_params_0.z;
float l9_344=(*sc_set2.UserUniforms).voxelization_params_0.w;
float l9_345=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.x;
float l9_346=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.y;
float l9_347=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.z;
float l9_348=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.w;
float l9_349=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.x;
float l9_350=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.y;
float3 l9_351=(*sc_set2.UserUniforms).voxelization_params_camera_pos;
float l9_352=l9_342/l9_343;
int l9_353=sc_GetLocalInstanceID(gl_InstanceIndex);
l9_192.position=(*sc_set2.UserUniforms).sc_ModelMatrixVoxelization*l9_192.position;
float3 l9_354=l9_192.position.xyz;
float3 l9_355=float3(float(l9_353%int(l9_344))*l9_342,float(l9_353/int(l9_344))*l9_342,(float(l9_353)*l9_352)+l9_349);
float3 l9_356=l9_354+l9_355;
float4 l9_357=float4(l9_356-l9_351,1.0);
float l9_358=l9_345;
float l9_359=l9_346;
float l9_360=l9_347;
float l9_361=l9_348;
float l9_362=l9_349;
float l9_363=l9_350;
float4x4 l9_364=float4x4(float4(2.0/(l9_359-l9_358),0.0,0.0,(-(l9_359+l9_358))/(l9_359-l9_358)),float4(0.0,2.0/(l9_361-l9_360),0.0,(-(l9_361+l9_360))/(l9_361-l9_360)),float4(0.0,0.0,(-2.0)/(l9_363-l9_362),(-(l9_363+l9_362))/(l9_363-l9_362)),float4(0.0,0.0,0.0,1.0));
float4x4 l9_365=l9_364;
float4 l9_366=l9_365*l9_357;
l9_366.w=1.0;
out.varScreenPos=l9_366;
float4 l9_367=l9_366*1.0;
sc_SetClipPosition(l9_367,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
param_9=l9_192;
}
else
{
if ((int(sc_OutputBounds_tmp)!=0))
{
sc_Vertex_t l9_368=param_9;
sc_Vertex_t l9_369=l9_368;
if ((int(sc_VertexBlending_tmp)!=0))
{
if ((int(sc_VertexBlendingUseNormals_tmp)!=0))
{
sc_Vertex_t l9_370=l9_369;
float3 l9_371=in.blendShape0Pos;
float3 l9_372=in.blendShape0Normal;
float l9_373=(*sc_set2.sc_DrawCallUBO).weights0.x;
sc_Vertex_t l9_374=l9_370;
float3 l9_375=l9_371;
float l9_376=l9_373;
float3 l9_377=l9_374.position.xyz+(l9_375*l9_376);
l9_374.position=float4(l9_377.x,l9_377.y,l9_377.z,l9_374.position.w);
l9_370=l9_374;
l9_370.normal+=(l9_372*l9_373);
l9_369=l9_370;
sc_Vertex_t l9_378=l9_369;
float3 l9_379=in.blendShape1Pos;
float3 l9_380=in.blendShape1Normal;
float l9_381=(*sc_set2.sc_DrawCallUBO).weights0.y;
sc_Vertex_t l9_382=l9_378;
float3 l9_383=l9_379;
float l9_384=l9_381;
float3 l9_385=l9_382.position.xyz+(l9_383*l9_384);
l9_382.position=float4(l9_385.x,l9_385.y,l9_385.z,l9_382.position.w);
l9_378=l9_382;
l9_378.normal+=(l9_380*l9_381);
l9_369=l9_378;
sc_Vertex_t l9_386=l9_369;
float3 l9_387=in.blendShape2Pos;
float3 l9_388=in.blendShape2Normal;
float l9_389=(*sc_set2.sc_DrawCallUBO).weights0.z;
sc_Vertex_t l9_390=l9_386;
float3 l9_391=l9_387;
float l9_392=l9_389;
float3 l9_393=l9_390.position.xyz+(l9_391*l9_392);
l9_390.position=float4(l9_393.x,l9_393.y,l9_393.z,l9_390.position.w);
l9_386=l9_390;
l9_386.normal+=(l9_388*l9_389);
l9_369=l9_386;
}
else
{
sc_Vertex_t l9_394=l9_369;
float3 l9_395=in.blendShape0Pos;
float l9_396=(*sc_set2.sc_DrawCallUBO).weights0.x;
float3 l9_397=l9_394.position.xyz+(l9_395*l9_396);
l9_394.position=float4(l9_397.x,l9_397.y,l9_397.z,l9_394.position.w);
l9_369=l9_394;
sc_Vertex_t l9_398=l9_369;
float3 l9_399=in.blendShape1Pos;
float l9_400=(*sc_set2.sc_DrawCallUBO).weights0.y;
float3 l9_401=l9_398.position.xyz+(l9_399*l9_400);
l9_398.position=float4(l9_401.x,l9_401.y,l9_401.z,l9_398.position.w);
l9_369=l9_398;
sc_Vertex_t l9_402=l9_369;
float3 l9_403=in.blendShape2Pos;
float l9_404=(*sc_set2.sc_DrawCallUBO).weights0.z;
float3 l9_405=l9_402.position.xyz+(l9_403*l9_404);
l9_402.position=float4(l9_405.x,l9_405.y,l9_405.z,l9_402.position.w);
l9_369=l9_402;
sc_Vertex_t l9_406=l9_369;
float3 l9_407=in.blendShape3Pos;
float l9_408=(*sc_set2.sc_DrawCallUBO).weights0.w;
float3 l9_409=l9_406.position.xyz+(l9_407*l9_408);
l9_406.position=float4(l9_409.x,l9_409.y,l9_409.z,l9_406.position.w);
l9_369=l9_406;
sc_Vertex_t l9_410=l9_369;
float3 l9_411=in.blendShape4Pos;
float l9_412=(*sc_set2.sc_DrawCallUBO).weights1.x;
float3 l9_413=l9_410.position.xyz+(l9_411*l9_412);
l9_410.position=float4(l9_413.x,l9_413.y,l9_413.z,l9_410.position.w);
l9_369=l9_410;
sc_Vertex_t l9_414=l9_369;
float3 l9_415=in.blendShape5Pos;
float l9_416=(*sc_set2.sc_DrawCallUBO).weights1.y;
float3 l9_417=l9_414.position.xyz+(l9_415*l9_416);
l9_414.position=float4(l9_417.x,l9_417.y,l9_417.z,l9_414.position.w);
l9_369=l9_414;
}
}
l9_368=l9_369;
sc_Vertex_t l9_418=l9_368;
float4 l9_419=l9_418.position;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_420=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_420=float4(1.0,fract(in.boneData.yzw));
l9_420.x-=dot(l9_420.yzw,float3(1.0));
}
float4 l9_421=l9_420;
float4 l9_422=l9_421;
int l9_423=int(in.boneData.x);
int l9_424=int(in.boneData.y);
int l9_425=int(in.boneData.z);
int l9_426=int(in.boneData.w);
int l9_427=l9_423;
float4 l9_428=l9_419;
float3 l9_429=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_430=l9_427;
float4 l9_431=(*sc_set2.sc_BonesUBO).sc_Bones[l9_430].boneMatrix[0];
float4 l9_432=(*sc_set2.sc_BonesUBO).sc_Bones[l9_430].boneMatrix[1];
float4 l9_433=(*sc_set2.sc_BonesUBO).sc_Bones[l9_430].boneMatrix[2];
float4 l9_434[3];
l9_434[0]=l9_431;
l9_434[1]=l9_432;
l9_434[2]=l9_433;
l9_429=float3(dot(l9_428,l9_434[0]),dot(l9_428,l9_434[1]),dot(l9_428,l9_434[2]));
}
else
{
l9_429=l9_428.xyz;
}
float3 l9_435=l9_429;
float3 l9_436=l9_435;
float l9_437=l9_422.x;
int l9_438=l9_424;
float4 l9_439=l9_419;
float3 l9_440=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_441=l9_438;
float4 l9_442=(*sc_set2.sc_BonesUBO).sc_Bones[l9_441].boneMatrix[0];
float4 l9_443=(*sc_set2.sc_BonesUBO).sc_Bones[l9_441].boneMatrix[1];
float4 l9_444=(*sc_set2.sc_BonesUBO).sc_Bones[l9_441].boneMatrix[2];
float4 l9_445[3];
l9_445[0]=l9_442;
l9_445[1]=l9_443;
l9_445[2]=l9_444;
l9_440=float3(dot(l9_439,l9_445[0]),dot(l9_439,l9_445[1]),dot(l9_439,l9_445[2]));
}
else
{
l9_440=l9_439.xyz;
}
float3 l9_446=l9_440;
float3 l9_447=l9_446;
float l9_448=l9_422.y;
int l9_449=l9_425;
float4 l9_450=l9_419;
float3 l9_451=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_452=l9_449;
float4 l9_453=(*sc_set2.sc_BonesUBO).sc_Bones[l9_452].boneMatrix[0];
float4 l9_454=(*sc_set2.sc_BonesUBO).sc_Bones[l9_452].boneMatrix[1];
float4 l9_455=(*sc_set2.sc_BonesUBO).sc_Bones[l9_452].boneMatrix[2];
float4 l9_456[3];
l9_456[0]=l9_453;
l9_456[1]=l9_454;
l9_456[2]=l9_455;
l9_451=float3(dot(l9_450,l9_456[0]),dot(l9_450,l9_456[1]),dot(l9_450,l9_456[2]));
}
else
{
l9_451=l9_450.xyz;
}
float3 l9_457=l9_451;
float3 l9_458=l9_457;
float l9_459=l9_422.z;
int l9_460=l9_426;
float4 l9_461=l9_419;
float3 l9_462=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_463=l9_460;
float4 l9_464=(*sc_set2.sc_BonesUBO).sc_Bones[l9_463].boneMatrix[0];
float4 l9_465=(*sc_set2.sc_BonesUBO).sc_Bones[l9_463].boneMatrix[1];
float4 l9_466=(*sc_set2.sc_BonesUBO).sc_Bones[l9_463].boneMatrix[2];
float4 l9_467[3];
l9_467[0]=l9_464;
l9_467[1]=l9_465;
l9_467[2]=l9_466;
l9_462=float3(dot(l9_461,l9_467[0]),dot(l9_461,l9_467[1]),dot(l9_461,l9_467[2]));
}
else
{
l9_462=l9_461.xyz;
}
float3 l9_468=l9_462;
float3 l9_469=(((l9_436*l9_437)+(l9_447*l9_448))+(l9_458*l9_459))+(l9_468*l9_422.w);
l9_419=float4(l9_469.x,l9_469.y,l9_469.z,l9_419.w);
}
l9_418.position=l9_419;
float3 l9_470=l9_418.normal;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_471=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_471=float4(1.0,fract(in.boneData.yzw));
l9_471.x-=dot(l9_471.yzw,float3(1.0));
}
float4 l9_472=l9_471;
float4 l9_473=l9_472;
int l9_474=int(in.boneData.x);
int l9_475=int(in.boneData.y);
int l9_476=int(in.boneData.z);
int l9_477=int(in.boneData.w);
int l9_478=l9_474;
float3x3 l9_479=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_478].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_478].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_478].normalMatrix[2].xyz));
float3x3 l9_480=l9_479;
float3x3 l9_481=l9_480;
int l9_482=l9_475;
float3x3 l9_483=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_482].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_482].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_482].normalMatrix[2].xyz));
float3x3 l9_484=l9_483;
float3x3 l9_485=l9_484;
int l9_486=l9_476;
float3x3 l9_487=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_486].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_486].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_486].normalMatrix[2].xyz));
float3x3 l9_488=l9_487;
float3x3 l9_489=l9_488;
int l9_490=l9_477;
float3x3 l9_491=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_490].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_490].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_490].normalMatrix[2].xyz));
float3x3 l9_492=l9_491;
float3x3 l9_493=l9_492;
l9_470=((((l9_481*l9_470)*l9_473.x)+((l9_485*l9_470)*l9_473.y))+((l9_489*l9_470)*l9_473.z))+((l9_493*l9_470)*l9_473.w);
}
l9_418.normal=l9_470;
float3 l9_494=l9_418.tangent;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_495=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_495=float4(1.0,fract(in.boneData.yzw));
l9_495.x-=dot(l9_495.yzw,float3(1.0));
}
float4 l9_496=l9_495;
float4 l9_497=l9_496;
int l9_498=int(in.boneData.x);
int l9_499=int(in.boneData.y);
int l9_500=int(in.boneData.z);
int l9_501=int(in.boneData.w);
int l9_502=l9_498;
float3x3 l9_503=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_502].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_502].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_502].normalMatrix[2].xyz));
float3x3 l9_504=l9_503;
float3x3 l9_505=l9_504;
int l9_506=l9_499;
float3x3 l9_507=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_506].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_506].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_506].normalMatrix[2].xyz));
float3x3 l9_508=l9_507;
float3x3 l9_509=l9_508;
int l9_510=l9_500;
float3x3 l9_511=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_510].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_510].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_510].normalMatrix[2].xyz));
float3x3 l9_512=l9_511;
float3x3 l9_513=l9_512;
int l9_514=l9_501;
float3x3 l9_515=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_514].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_514].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_514].normalMatrix[2].xyz));
float3x3 l9_516=l9_515;
float3x3 l9_517=l9_516;
l9_494=((((l9_505*l9_494)*l9_497.x)+((l9_509*l9_494)*l9_497.y))+((l9_513*l9_494)*l9_497.z))+((l9_517*l9_494)*l9_497.w);
}
l9_418.tangent=l9_494;
l9_368=l9_418;
float3 l9_518=(*sc_set2.UserUniforms).voxelization_params_camera_pos;
float2 l9_519=((l9_368.position.xy/float2(l9_368.position.w))*0.5)+float2(0.5);
out.varTex01=float4(l9_519.x,l9_519.y,out.varTex01.z,out.varTex01.w);
l9_368.position=(*sc_set2.UserUniforms).sc_ModelMatrixVoxelization*l9_368.position;
float3 l9_520=l9_368.position.xyz-l9_518;
l9_368.position=float4(l9_520.x,l9_520.y,l9_520.z,l9_368.position.w);
out.varPosAndMotion=float4(l9_368.position.xyz.x,l9_368.position.xyz.y,l9_368.position.xyz.z,out.varPosAndMotion.w);
float3 l9_521=normalize(l9_368.normal);
out.varNormalAndMotion=float4(l9_521.x,l9_521.y,l9_521.z,out.varNormalAndMotion.w);
float l9_522=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.x;
float l9_523=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.y;
float l9_524=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.z;
float l9_525=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.w;
float l9_526=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.x;
float l9_527=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.y;
float l9_528=l9_522;
float l9_529=l9_523;
float l9_530=l9_524;
float l9_531=l9_525;
float l9_532=l9_526;
float l9_533=l9_527;
float4x4 l9_534=float4x4(float4(2.0/(l9_529-l9_528),0.0,0.0,(-(l9_529+l9_528))/(l9_529-l9_528)),float4(0.0,2.0/(l9_531-l9_530),0.0,(-(l9_531+l9_530))/(l9_531-l9_530)),float4(0.0,0.0,(-2.0)/(l9_533-l9_532),(-(l9_533+l9_532))/(l9_533-l9_532)),float4(0.0,0.0,0.0,1.0));
float4x4 l9_535=l9_534;
float4 l9_536=float4(0.0);
float3 l9_537=(l9_535*l9_368.position).xyz;
l9_536=float4(l9_537.x,l9_537.y,l9_537.z,l9_536.w);
l9_536.w=1.0;
out.varScreenPos=l9_536;
float4 l9_538=l9_536*1.0;
float4 l9_539=l9_538;
sc_SetClipPosition(l9_539,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
param_9=l9_368;
}
}
v=param_9;
float3 param_14=out.varPosAndMotion.xyz;
if ((int(sc_MotionVectorsPass_tmp)!=0))
{
float4 l9_540=((*sc_set2.UserUniforms).sc_PrevFrameModelMatrix*(*sc_set2.sc_DrawCallUBO).sc_ModelMatrixInverse)*float4(param_14,1.0);
float3 l9_541=param_14;
float3 l9_542=l9_540.xyz;
if ((int(sc_MotionVectorsPass_tmp)!=0))
{
int l9_543=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_543=0;
}
else
{
l9_543=gl_InstanceIndex%2;
}
int l9_544=l9_543;
float4 l9_545=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_544]*float4(l9_541,1.0);
float2 l9_546=l9_545.xy/float2(l9_545.w);
l9_545=float4(l9_546.x,l9_546.y,l9_545.z,l9_545.w);
int l9_547=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_547=0;
}
else
{
l9_547=gl_InstanceIndex%2;
}
int l9_548=l9_547;
float4 l9_549=(*sc_set1.sc_CameraUBO).sc_PrevFrameViewProjectionMatrixArray[l9_548]*float4(l9_542,1.0);
float2 l9_550=l9_549.xy/float2(l9_549.w);
l9_549=float4(l9_550.x,l9_550.y,l9_549.z,l9_549.w);
float2 l9_551=(l9_545.xy-l9_549.xy)*0.5;
out.varPosAndMotion.w=l9_551.x;
out.varNormalAndMotion.w=l9_551.y;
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
struct ssGlobals
{
float gTimeElapsed;
float gTimeDelta;
float gTimeElapsedShifted;
float4 VertexColor;
float3 SurfacePosition_ObjectSpaceBlendedAndSkinned;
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
float2 size;
float cornerRadius;
float borderSize;
float border;
float2 uvSize;
float3x3 backgroundTextureTransform;
float4 backgroundTextureUvMinMax;
float4 backgroundTextureBorderColor;
float useTexture;
float2 textureMode;
float textureWrap;
float4 backgroundColor;
float4 colors[6];
float percents[6];
float stops;
float linearGradientStart;
float linearGradientLength;
float sinLinearGradientAngle;
float cosLinearGradientAngle;
float2 gradientStartPosition;
float radialGradientLength;
float gradientType;
float opacityFactor;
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
texture2d<float> backgroundTexture [[id(0)]];
texture2d<float> intensityTexture [[id(1)]];
texture2d<float> sc_ScreenTexture [[id(13)]];
sampler backgroundTextureSmpSC [[id(19)]];
sampler intensityTextureSmpSC [[id(20)]];
sampler sc_ScreenTextureSmpSC [[id(25)]];
};
struct sc_Set1
{
constant sc_CameraUBO_obj* sc_CameraUBO [[id(1)]];
};
struct sc_Set2
{
constant userUniformsObj* UserUniforms [[id(0)]];
constant sc_DrawCallUBO_obj* sc_DrawCallUBO [[id(3)]];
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
float4 varScreenPos [[user(locn4)]];
int varStereoViewID [[user(locn8)]];
float varClipDistance [[user(locn9)]];
float4 varColor [[user(locn10)]];
float4 PreviewVertexColor [[user(locn11)]];
float PreviewVertexSaved [[user(locn12)]];
};
// Implementation of the GLSL mod() function,which is slightly different than Metal fmod()
template<typename Tx,typename Ty>
Tx mod(Tx x,Ty y)
{
return x-y*floor(x/y);
}
float4 N1_sampleBackground(thread const float2& N1_uv,thread float& N1_useTexture,thread float2& N1_textureMode,thread float& N1_textureWrap,thread float4& N1_backgroundColor,thread int& varStereoViewID,constant userUniformsObj& UserUniforms,thread texture2d<float> backgroundTexture,thread sampler backgroundTextureSmpSC)
{
if (N1_useTexture<1.0)
{
return N1_backgroundColor;
}
float2 tUv=N1_uv*0.5;
tUv*=N1_textureMode;
tUv+=float2(0.5);
if (N1_textureWrap<0.5)
{
float outside=fast::max(step(1.05,tUv.x),step(1.05,tUv.y));
outside=fast::max(outside,step(tUv.x,-0.050000001));
outside=fast::max(outside,step(tUv.y,-0.050000001));
float2 param=tUv;
float4 l9_0=float4(0.0);
int l9_1;
if ((int(backgroundTextureHasSwappedViews_tmp)!=0))
{
int l9_2=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_2=0;
}
else
{
l9_2=varStereoViewID;
}
int l9_3=l9_2;
l9_1=1-l9_3;
}
else
{
int l9_4=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_4=0;
}
else
{
l9_4=varStereoViewID;
}
int l9_5=l9_4;
l9_1=l9_5;
}
int l9_6=l9_1;
int l9_7=backgroundTextureLayout_tmp;
int l9_8=l9_6;
float2 l9_9=param;
bool l9_10=(int(SC_USE_UV_TRANSFORM_backgroundTexture_tmp)!=0);
float3x3 l9_11=UserUniforms.backgroundTextureTransform;
int2 l9_12=int2(SC_SOFTWARE_WRAP_MODE_U_backgroundTexture_tmp,SC_SOFTWARE_WRAP_MODE_V_backgroundTexture_tmp);
bool l9_13=(int(SC_USE_UV_MIN_MAX_backgroundTexture_tmp)!=0);
float4 l9_14=UserUniforms.backgroundTextureUvMinMax;
bool l9_15=(int(SC_USE_CLAMP_TO_BORDER_backgroundTexture_tmp)!=0);
float4 l9_16=UserUniforms.backgroundTextureBorderColor;
float l9_17=0.0;
bool l9_18=l9_15&&(!l9_13);
float l9_19=1.0;
float l9_20=l9_9.x;
int l9_21=l9_12.x;
if (l9_21==1)
{
l9_20=fract(l9_20);
}
else
{
if (l9_21==2)
{
float l9_22=fract(l9_20);
float l9_23=l9_20-l9_22;
float l9_24=step(0.25,fract(l9_23*0.5));
l9_20=mix(l9_22,1.0-l9_22,fast::clamp(l9_24,0.0,1.0));
}
}
float l9_25=l9_20;
l9_9.x=l9_25;
float l9_26=l9_9.y;
int l9_27=l9_12.y;
if (l9_27==1)
{
l9_26=fract(l9_26);
}
else
{
if (l9_27==2)
{
float l9_28=fract(l9_26);
float l9_29=l9_26-l9_28;
float l9_30=step(0.25,fract(l9_29*0.5));
l9_26=mix(l9_28,1.0-l9_28,fast::clamp(l9_30,0.0,1.0));
}
}
float l9_31=l9_26;
l9_9.y=l9_31;
if (l9_13)
{
bool l9_32=l9_15;
bool l9_33;
if (l9_32)
{
l9_33=l9_12.x==3;
}
else
{
l9_33=l9_32;
}
float l9_34=l9_9.x;
float l9_35=l9_14.x;
float l9_36=l9_14.z;
bool l9_37=l9_33;
float l9_38=l9_19;
float l9_39=fast::clamp(l9_34,l9_35,l9_36);
float l9_40=step(abs(l9_34-l9_39),9.9999997e-06);
l9_38*=(l9_40+((1.0-float(l9_37))*(1.0-l9_40)));
float l9_41=l9_39;
l9_19=l9_38;
l9_9.x=l9_41;
bool l9_42=l9_15;
bool l9_43;
if (l9_42)
{
l9_43=l9_12.y==3;
}
else
{
l9_43=l9_42;
}
float l9_44=l9_9.y;
float l9_45=l9_14.y;
float l9_46=l9_14.w;
bool l9_47=l9_43;
float l9_48=l9_19;
float l9_49=fast::clamp(l9_44,l9_45,l9_46);
float l9_50=step(abs(l9_44-l9_49),9.9999997e-06);
l9_48*=(l9_50+((1.0-float(l9_47))*(1.0-l9_50)));
float l9_51=l9_49;
l9_19=l9_48;
l9_9.y=l9_51;
}
float2 l9_52=l9_9;
bool l9_53=l9_10;
float3x3 l9_54=l9_11;
if (l9_53)
{
l9_52=float2((l9_54*float3(l9_52,1.0)).xy);
}
float2 l9_55=l9_52;
l9_9=l9_55;
float l9_56=l9_9.x;
int l9_57=l9_12.x;
bool l9_58=l9_18;
float l9_59=l9_19;
if ((l9_57==0)||(l9_57==3))
{
float l9_60=l9_56;
float l9_61=0.0;
float l9_62=1.0;
bool l9_63=l9_58;
float l9_64=l9_59;
float l9_65=fast::clamp(l9_60,l9_61,l9_62);
float l9_66=step(abs(l9_60-l9_65),9.9999997e-06);
l9_64*=(l9_66+((1.0-float(l9_63))*(1.0-l9_66)));
float l9_67=l9_65;
l9_59=l9_64;
l9_56=l9_67;
}
float l9_68=l9_56;
l9_19=l9_59;
l9_9.x=l9_68;
float l9_69=l9_9.y;
int l9_70=l9_12.y;
bool l9_71=l9_18;
float l9_72=l9_19;
if ((l9_70==0)||(l9_70==3))
{
float l9_73=l9_69;
float l9_74=0.0;
float l9_75=1.0;
bool l9_76=l9_71;
float l9_77=l9_72;
float l9_78=fast::clamp(l9_73,l9_74,l9_75);
float l9_79=step(abs(l9_73-l9_78),9.9999997e-06);
l9_77*=(l9_79+((1.0-float(l9_76))*(1.0-l9_79)));
float l9_80=l9_78;
l9_72=l9_77;
l9_69=l9_80;
}
float l9_81=l9_69;
l9_19=l9_72;
l9_9.y=l9_81;
float2 l9_82=l9_9;
int l9_83=l9_7;
int l9_84=l9_8;
float l9_85=l9_17;
float2 l9_86=l9_82;
int l9_87=l9_83;
int l9_88=l9_84;
float3 l9_89=float3(0.0);
if (l9_87==0)
{
l9_89=float3(l9_86,0.0);
}
else
{
if (l9_87==1)
{
l9_89=float3(l9_86.x,(l9_86.y*0.5)+(0.5-(float(l9_88)*0.5)),0.0);
}
else
{
l9_89=float3(l9_86,float(l9_88));
}
}
float3 l9_90=l9_89;
float3 l9_91=l9_90;
float4 l9_92=backgroundTexture.sample(backgroundTextureSmpSC,l9_91.xy,bias(l9_85));
float4 l9_93=l9_92;
if (l9_15)
{
l9_93=mix(l9_16,l9_93,float4(l9_19));
}
float4 l9_94=l9_93;
l9_0=l9_94;
float4 l9_95=l9_0;
return mix(l9_95,N1_backgroundColor,float4(outside));
}
else
{
if (N1_textureWrap>1.5)
{
tUv.x=fast::max(0.0,tUv.x);
tUv.x=fast::min(1.0,tUv.x);
tUv.y=fast::max(0.0,tUv.y);
tUv.y=fast::min(1.0,tUv.y);
float2 param_1=tUv;
float4 l9_96=float4(0.0);
int l9_97;
if ((int(backgroundTextureHasSwappedViews_tmp)!=0))
{
int l9_98=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_98=0;
}
else
{
l9_98=varStereoViewID;
}
int l9_99=l9_98;
l9_97=1-l9_99;
}
else
{
int l9_100=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_100=0;
}
else
{
l9_100=varStereoViewID;
}
int l9_101=l9_100;
l9_97=l9_101;
}
int l9_102=l9_97;
int l9_103=backgroundTextureLayout_tmp;
int l9_104=l9_102;
float2 l9_105=param_1;
bool l9_106=(int(SC_USE_UV_TRANSFORM_backgroundTexture_tmp)!=0);
float3x3 l9_107=UserUniforms.backgroundTextureTransform;
int2 l9_108=int2(SC_SOFTWARE_WRAP_MODE_U_backgroundTexture_tmp,SC_SOFTWARE_WRAP_MODE_V_backgroundTexture_tmp);
bool l9_109=(int(SC_USE_UV_MIN_MAX_backgroundTexture_tmp)!=0);
float4 l9_110=UserUniforms.backgroundTextureUvMinMax;
bool l9_111=(int(SC_USE_CLAMP_TO_BORDER_backgroundTexture_tmp)!=0);
float4 l9_112=UserUniforms.backgroundTextureBorderColor;
float l9_113=0.0;
bool l9_114=l9_111&&(!l9_109);
float l9_115=1.0;
float l9_116=l9_105.x;
int l9_117=l9_108.x;
if (l9_117==1)
{
l9_116=fract(l9_116);
}
else
{
if (l9_117==2)
{
float l9_118=fract(l9_116);
float l9_119=l9_116-l9_118;
float l9_120=step(0.25,fract(l9_119*0.5));
l9_116=mix(l9_118,1.0-l9_118,fast::clamp(l9_120,0.0,1.0));
}
}
float l9_121=l9_116;
l9_105.x=l9_121;
float l9_122=l9_105.y;
int l9_123=l9_108.y;
if (l9_123==1)
{
l9_122=fract(l9_122);
}
else
{
if (l9_123==2)
{
float l9_124=fract(l9_122);
float l9_125=l9_122-l9_124;
float l9_126=step(0.25,fract(l9_125*0.5));
l9_122=mix(l9_124,1.0-l9_124,fast::clamp(l9_126,0.0,1.0));
}
}
float l9_127=l9_122;
l9_105.y=l9_127;
if (l9_109)
{
bool l9_128=l9_111;
bool l9_129;
if (l9_128)
{
l9_129=l9_108.x==3;
}
else
{
l9_129=l9_128;
}
float l9_130=l9_105.x;
float l9_131=l9_110.x;
float l9_132=l9_110.z;
bool l9_133=l9_129;
float l9_134=l9_115;
float l9_135=fast::clamp(l9_130,l9_131,l9_132);
float l9_136=step(abs(l9_130-l9_135),9.9999997e-06);
l9_134*=(l9_136+((1.0-float(l9_133))*(1.0-l9_136)));
float l9_137=l9_135;
l9_115=l9_134;
l9_105.x=l9_137;
bool l9_138=l9_111;
bool l9_139;
if (l9_138)
{
l9_139=l9_108.y==3;
}
else
{
l9_139=l9_138;
}
float l9_140=l9_105.y;
float l9_141=l9_110.y;
float l9_142=l9_110.w;
bool l9_143=l9_139;
float l9_144=l9_115;
float l9_145=fast::clamp(l9_140,l9_141,l9_142);
float l9_146=step(abs(l9_140-l9_145),9.9999997e-06);
l9_144*=(l9_146+((1.0-float(l9_143))*(1.0-l9_146)));
float l9_147=l9_145;
l9_115=l9_144;
l9_105.y=l9_147;
}
float2 l9_148=l9_105;
bool l9_149=l9_106;
float3x3 l9_150=l9_107;
if (l9_149)
{
l9_148=float2((l9_150*float3(l9_148,1.0)).xy);
}
float2 l9_151=l9_148;
l9_105=l9_151;
float l9_152=l9_105.x;
int l9_153=l9_108.x;
bool l9_154=l9_114;
float l9_155=l9_115;
if ((l9_153==0)||(l9_153==3))
{
float l9_156=l9_152;
float l9_157=0.0;
float l9_158=1.0;
bool l9_159=l9_154;
float l9_160=l9_155;
float l9_161=fast::clamp(l9_156,l9_157,l9_158);
float l9_162=step(abs(l9_156-l9_161),9.9999997e-06);
l9_160*=(l9_162+((1.0-float(l9_159))*(1.0-l9_162)));
float l9_163=l9_161;
l9_155=l9_160;
l9_152=l9_163;
}
float l9_164=l9_152;
l9_115=l9_155;
l9_105.x=l9_164;
float l9_165=l9_105.y;
int l9_166=l9_108.y;
bool l9_167=l9_114;
float l9_168=l9_115;
if ((l9_166==0)||(l9_166==3))
{
float l9_169=l9_165;
float l9_170=0.0;
float l9_171=1.0;
bool l9_172=l9_167;
float l9_173=l9_168;
float l9_174=fast::clamp(l9_169,l9_170,l9_171);
float l9_175=step(abs(l9_169-l9_174),9.9999997e-06);
l9_173*=(l9_175+((1.0-float(l9_172))*(1.0-l9_175)));
float l9_176=l9_174;
l9_168=l9_173;
l9_165=l9_176;
}
float l9_177=l9_165;
l9_115=l9_168;
l9_105.y=l9_177;
float2 l9_178=l9_105;
int l9_179=l9_103;
int l9_180=l9_104;
float l9_181=l9_113;
float2 l9_182=l9_178;
int l9_183=l9_179;
int l9_184=l9_180;
float3 l9_185=float3(0.0);
if (l9_183==0)
{
l9_185=float3(l9_182,0.0);
}
else
{
if (l9_183==1)
{
l9_185=float3(l9_182.x,(l9_182.y*0.5)+(0.5-(float(l9_184)*0.5)),0.0);
}
else
{
l9_185=float3(l9_182,float(l9_184));
}
}
float3 l9_186=l9_185;
float3 l9_187=l9_186;
float4 l9_188=backgroundTexture.sample(backgroundTextureSmpSC,l9_187.xy,bias(l9_181));
float4 l9_189=l9_188;
if (l9_111)
{
l9_189=mix(l9_112,l9_189,float4(l9_115));
}
float4 l9_190=l9_189;
l9_96=l9_190;
float4 l9_191=l9_96;
return l9_191;
}
else
{
float2 param_2=tUv;
float4 l9_192=float4(0.0);
int l9_193;
if ((int(backgroundTextureHasSwappedViews_tmp)!=0))
{
int l9_194=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_194=0;
}
else
{
l9_194=varStereoViewID;
}
int l9_195=l9_194;
l9_193=1-l9_195;
}
else
{
int l9_196=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_196=0;
}
else
{
l9_196=varStereoViewID;
}
int l9_197=l9_196;
l9_193=l9_197;
}
int l9_198=l9_193;
int l9_199=backgroundTextureLayout_tmp;
int l9_200=l9_198;
float2 l9_201=param_2;
bool l9_202=(int(SC_USE_UV_TRANSFORM_backgroundTexture_tmp)!=0);
float3x3 l9_203=UserUniforms.backgroundTextureTransform;
int2 l9_204=int2(SC_SOFTWARE_WRAP_MODE_U_backgroundTexture_tmp,SC_SOFTWARE_WRAP_MODE_V_backgroundTexture_tmp);
bool l9_205=(int(SC_USE_UV_MIN_MAX_backgroundTexture_tmp)!=0);
float4 l9_206=UserUniforms.backgroundTextureUvMinMax;
bool l9_207=(int(SC_USE_CLAMP_TO_BORDER_backgroundTexture_tmp)!=0);
float4 l9_208=UserUniforms.backgroundTextureBorderColor;
float l9_209=0.0;
bool l9_210=l9_207&&(!l9_205);
float l9_211=1.0;
float l9_212=l9_201.x;
int l9_213=l9_204.x;
if (l9_213==1)
{
l9_212=fract(l9_212);
}
else
{
if (l9_213==2)
{
float l9_214=fract(l9_212);
float l9_215=l9_212-l9_214;
float l9_216=step(0.25,fract(l9_215*0.5));
l9_212=mix(l9_214,1.0-l9_214,fast::clamp(l9_216,0.0,1.0));
}
}
float l9_217=l9_212;
l9_201.x=l9_217;
float l9_218=l9_201.y;
int l9_219=l9_204.y;
if (l9_219==1)
{
l9_218=fract(l9_218);
}
else
{
if (l9_219==2)
{
float l9_220=fract(l9_218);
float l9_221=l9_218-l9_220;
float l9_222=step(0.25,fract(l9_221*0.5));
l9_218=mix(l9_220,1.0-l9_220,fast::clamp(l9_222,0.0,1.0));
}
}
float l9_223=l9_218;
l9_201.y=l9_223;
if (l9_205)
{
bool l9_224=l9_207;
bool l9_225;
if (l9_224)
{
l9_225=l9_204.x==3;
}
else
{
l9_225=l9_224;
}
float l9_226=l9_201.x;
float l9_227=l9_206.x;
float l9_228=l9_206.z;
bool l9_229=l9_225;
float l9_230=l9_211;
float l9_231=fast::clamp(l9_226,l9_227,l9_228);
float l9_232=step(abs(l9_226-l9_231),9.9999997e-06);
l9_230*=(l9_232+((1.0-float(l9_229))*(1.0-l9_232)));
float l9_233=l9_231;
l9_211=l9_230;
l9_201.x=l9_233;
bool l9_234=l9_207;
bool l9_235;
if (l9_234)
{
l9_235=l9_204.y==3;
}
else
{
l9_235=l9_234;
}
float l9_236=l9_201.y;
float l9_237=l9_206.y;
float l9_238=l9_206.w;
bool l9_239=l9_235;
float l9_240=l9_211;
float l9_241=fast::clamp(l9_236,l9_237,l9_238);
float l9_242=step(abs(l9_236-l9_241),9.9999997e-06);
l9_240*=(l9_242+((1.0-float(l9_239))*(1.0-l9_242)));
float l9_243=l9_241;
l9_211=l9_240;
l9_201.y=l9_243;
}
float2 l9_244=l9_201;
bool l9_245=l9_202;
float3x3 l9_246=l9_203;
if (l9_245)
{
l9_244=float2((l9_246*float3(l9_244,1.0)).xy);
}
float2 l9_247=l9_244;
l9_201=l9_247;
float l9_248=l9_201.x;
int l9_249=l9_204.x;
bool l9_250=l9_210;
float l9_251=l9_211;
if ((l9_249==0)||(l9_249==3))
{
float l9_252=l9_248;
float l9_253=0.0;
float l9_254=1.0;
bool l9_255=l9_250;
float l9_256=l9_251;
float l9_257=fast::clamp(l9_252,l9_253,l9_254);
float l9_258=step(abs(l9_252-l9_257),9.9999997e-06);
l9_256*=(l9_258+((1.0-float(l9_255))*(1.0-l9_258)));
float l9_259=l9_257;
l9_251=l9_256;
l9_248=l9_259;
}
float l9_260=l9_248;
l9_211=l9_251;
l9_201.x=l9_260;
float l9_261=l9_201.y;
int l9_262=l9_204.y;
bool l9_263=l9_210;
float l9_264=l9_211;
if ((l9_262==0)||(l9_262==3))
{
float l9_265=l9_261;
float l9_266=0.0;
float l9_267=1.0;
bool l9_268=l9_263;
float l9_269=l9_264;
float l9_270=fast::clamp(l9_265,l9_266,l9_267);
float l9_271=step(abs(l9_265-l9_270),9.9999997e-06);
l9_269*=(l9_271+((1.0-float(l9_268))*(1.0-l9_271)));
float l9_272=l9_270;
l9_264=l9_269;
l9_261=l9_272;
}
float l9_273=l9_261;
l9_211=l9_264;
l9_201.y=l9_273;
float2 l9_274=l9_201;
int l9_275=l9_199;
int l9_276=l9_200;
float l9_277=l9_209;
float2 l9_278=l9_274;
int l9_279=l9_275;
int l9_280=l9_276;
float3 l9_281=float3(0.0);
if (l9_279==0)
{
l9_281=float3(l9_278,0.0);
}
else
{
if (l9_279==1)
{
l9_281=float3(l9_278.x,(l9_278.y*0.5)+(0.5-(float(l9_280)*0.5)),0.0);
}
else
{
l9_281=float3(l9_278,float(l9_280));
}
}
float3 l9_282=l9_281;
float3 l9_283=l9_282;
float4 l9_284=backgroundTexture.sample(backgroundTextureSmpSC,l9_283.xy,bias(l9_277));
float4 l9_285=l9_284;
if (l9_207)
{
l9_285=mix(l9_208,l9_285,float4(l9_211));
}
float4 l9_286=l9_285;
l9_192=l9_286;
float4 l9_287=l9_192;
return l9_287;
}
}
}
float4 N1_applyFillGradient(thread const float2& N1_uv,thread const float4& bgColor,thread const float& rectDist,thread int& N1_stops,thread float& N1_useTexture,thread float& N1_linearGradientStart,thread float& N1_linearGradientLength,thread float& N1_sinLinearGradientAngle,thread float& N1_cosLinearGradientAngle,thread float2& N1_gradientStartPosition,thread float& N1_radialGradientLength,thread float& N1_gradientType,constant userUniformsObj& UserUniforms)
{
if (N1_stops<=0)
{
return bgColor;
}
int type=int(N1_gradientType);
float t=0.0;
if (type==0)
{
t=(N1_uv.x*N1_cosLinearGradientAngle)-(N1_uv.y*N1_sinLinearGradientAngle);
}
else
{
if (type==1)
{
t=distance(N1_uv,N1_gradientStartPosition)*N1_radialGradientLength;
}
else
{
t=rectDist;
}
}
int param=0;
float4 l9_0=float4(0.0);
l9_0=UserUniforms.colors[clamp(param,0,5)];
float4 l9_1=l9_0;
float4 result=l9_1;
if (type==0)
{
int param_1=1;
float4 l9_2=float4(0.0);
l9_2=UserUniforms.colors[clamp(param_1,0,5)];
float4 l9_3=l9_2;
int param_2=0;
float l9_4=0.0;
l9_4=UserUniforms.percents[clamp(param_2,0,5)];
float l9_5=l9_4;
int param_3=1;
float l9_6=0.0;
l9_6=UserUniforms.percents[clamp(param_3,0,5)];
float l9_7=l9_6;
result=mix(result,l9_3,float4(smoothstep(N1_linearGradientStart+(l9_5*N1_linearGradientLength),N1_linearGradientStart+(l9_7*N1_linearGradientLength),t)));
if (N1_stops>2)
{
int i=1;
for (int snapLoopIndex=0; snapLoopIndex==0; snapLoopIndex+=0)
{
if (i<(N1_stops-1))
{
int param_4=i+1;
float4 l9_8=float4(0.0);
l9_8=UserUniforms.colors[clamp(param_4,0,5)];
float4 l9_9=l9_8;
int param_5=i;
float l9_10=0.0;
l9_10=UserUniforms.percents[clamp(param_5,0,5)];
float l9_11=l9_10;
int param_6=i+1;
float l9_12=0.0;
l9_12=UserUniforms.percents[clamp(param_6,0,5)];
float l9_13=l9_12;
result=mix(result,l9_9,float4(smoothstep(N1_linearGradientStart+(l9_11*N1_linearGradientLength),N1_linearGradientStart+(l9_13*N1_linearGradientLength),t)));
i++;
continue;
}
else
{
break;
}
}
}
}
else
{
int param_7=1;
float4 l9_14=float4(0.0);
l9_14=UserUniforms.colors[clamp(param_7,0,5)];
float4 l9_15=l9_14;
int param_8=0;
float l9_16=0.0;
l9_16=UserUniforms.percents[clamp(param_8,0,5)];
float l9_17=l9_16;
int param_9=1;
float l9_18=0.0;
l9_18=UserUniforms.percents[clamp(param_9,0,5)];
float l9_19=l9_18;
result=mix(result,l9_15,float4(smoothstep(l9_17,l9_19,t)));
if (N1_stops>2)
{
int i_1=1;
for (int snapLoopIndex=0; snapLoopIndex==0; snapLoopIndex+=0)
{
if (i_1<(N1_stops-1))
{
int param_10=i_1+1;
float4 l9_20=float4(0.0);
l9_20=UserUniforms.colors[clamp(param_10,0,5)];
float4 l9_21=l9_20;
int param_11=i_1;
float l9_22=0.0;
l9_22=UserUniforms.percents[clamp(param_11,0,5)];
float l9_23=l9_22;
int param_12=i_1+1;
float l9_24=0.0;
l9_24=UserUniforms.percents[clamp(param_12,0,5)];
float l9_25=l9_24;
result=mix(result,l9_21,float4(smoothstep(l9_23,l9_25,t)));
i_1++;
continue;
}
else
{
break;
}
}
}
}
if (N1_useTexture==1.0)
{
result=mix(result,bgColor,float4(1.0-result.w));
}
return result;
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
fragment main_frag_out main_frag(main_frag_in in [[stage_in]],constant sc_Set0& sc_set0 [[buffer(0)]],constant sc_Set1& sc_set1 [[buffer(1)]],constant sc_Set2& sc_set2 [[buffer(2)]],float4 gl_FragCoord [[position]])
{
main_frag_out out={};
int N1_stops=0;
float2 N1_uv=float2(0.0);
float N1_useTexture=0.0;
float2 N1_textureMode=float2(0.0);
float N1_textureWrap=0.0;
float4 N1_backgroundColor=float4(0.0);
float N1_linearGradientStart=0.0;
float N1_linearGradientLength=0.0;
float N1_sinLinearGradientAngle=0.0;
float N1_cosLinearGradientAngle=0.0;
float2 N1_gradientStartPosition=float2(0.0);
float N1_radialGradientLength=0.0;
float N1_gradientType=0.0;
float N1_opacityFactor=0.0;
float4 N1_FinalColor=float4(0.0);
float2 N0_uvSize=float2(0.0);
float2 N0_uv=float2(0.0);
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
Globals.VertexColor=in.varColor;
Globals.SurfacePosition_ObjectSpaceBlendedAndSkinned=((*sc_set2.sc_DrawCallUBO).sc_ModelMatrixInverse*float4(in.varPosAndMotion.xyz,1.0)).xyz;
float2 Output_N8=float2(0.0);
float2 param=(*sc_set2.UserUniforms).uvSize;
Output_N8=param;
float2 uv_N0=float2(0.0);
float2 param_1=Output_N8;
ssGlobals param_3=Globals;
ssGlobals tempGlobals=param_3;
float2 param_2=float2(0.0);
N0_uvSize=param_1;
float3 l9_0=tempGlobals.SurfacePosition_ObjectSpaceBlendedAndSkinned;
float3 l9_1=l9_0;
N0_uv=l9_1.xy*N0_uvSize;
param_2=N0_uv;
uv_N0=param_2;
float Output_N11=0.0;
float param_4=(*sc_set2.UserUniforms).useTexture;
Output_N11=param_4;
float2 Output_N12=float2(0.0);
float2 param_5=(*sc_set2.UserUniforms).textureMode;
Output_N12=param_5;
float Output_N13=0.0;
float param_6=(*sc_set2.UserUniforms).textureWrap;
Output_N13=param_6;
float4 Output_N14=float4(0.0);
float4 param_7=(*sc_set2.UserUniforms).backgroundColor;
Output_N14=param_7;
float Output_N16=0.0;
float param_8=(*sc_set2.UserUniforms).stops;
Output_N16=param_8;
float Output_N17=0.0;
float param_9=(*sc_set2.UserUniforms).linearGradientStart;
Output_N17=param_9;
float Output_N18=0.0;
float param_10=(*sc_set2.UserUniforms).linearGradientLength;
Output_N18=param_10;
float Output_N19=0.0;
float param_11=(*sc_set2.UserUniforms).sinLinearGradientAngle;
Output_N19=param_11;
float Output_N20=0.0;
float param_12=(*sc_set2.UserUniforms).cosLinearGradientAngle;
Output_N20=param_12;
float2 Output_N21=float2(0.0);
float2 param_13=(*sc_set2.UserUniforms).gradientStartPosition;
Output_N21=param_13;
float Output_N22=0.0;
float param_14=(*sc_set2.UserUniforms).radialGradientLength;
Output_N22=param_14;
float Output_N23=0.0;
float param_15=(*sc_set2.UserUniforms).gradientType;
Output_N23=param_15;
float Output_N74=0.0;
float param_16=(*sc_set2.UserUniforms).opacityFactor;
Output_N74=param_16;
float4 FinalColor_N1=float4(0.0);
float2 param_17=uv_N0;
float param_18=Output_N11;
float2 param_19=Output_N12;
float param_20=Output_N13;
float4 param_21=Output_N14;
float param_22=Output_N16;
float param_23=Output_N17;
float param_24=Output_N18;
float param_25=Output_N19;
float param_26=Output_N20;
float2 param_27=Output_N21;
float param_28=Output_N22;
float param_29=Output_N23;
float param_30=Output_N74;
ssGlobals param_32=Globals;
tempGlobals=param_32;
float4 param_31=float4(0.0);
N1_uv=param_17;
N1_useTexture=param_18;
N1_textureMode=param_19;
N1_textureWrap=param_20;
N1_backgroundColor=param_21;
N1_stops=int(param_22);
N1_linearGradientStart=param_23;
N1_linearGradientLength=param_24;
N1_sinLinearGradientAngle=param_25;
N1_cosLinearGradientAngle=param_26;
N1_gradientStartPosition=param_27;
N1_radialGradientLength=param_28;
N1_gradientType=param_29;
N1_opacityFactor=param_30;
float4 l9_2=tempGlobals.VertexColor;
float l9_3=l9_2.w;
float2 l9_4=N1_uv;
float4 l9_5=N1_sampleBackground(l9_4,N1_useTexture,N1_textureMode,N1_textureWrap,N1_backgroundColor,in.varStereoViewID,(*sc_set2.UserUniforms),sc_set0.backgroundTexture,sc_set0.backgroundTextureSmpSC);
float2 l9_6=N1_uv;
float4 l9_7=l9_5;
float l9_8=l9_3;
float4 l9_9=N1_applyFillGradient(l9_6,l9_7,l9_8,N1_stops,N1_useTexture,N1_linearGradientStart,N1_linearGradientLength,N1_sinLinearGradientAngle,N1_cosLinearGradientAngle,N1_gradientStartPosition,N1_radialGradientLength,N1_gradientType,(*sc_set2.UserUniforms));
l9_9.w*=N1_opacityFactor;
N1_FinalColor=l9_9;
param_31=N1_FinalColor;
FinalColor_N1=param_31;
FinalColor=FinalColor_N1;
float param_33=FinalColor.w;
if (sc_BlendMode_tmp==8)
{
if (param_33<(*sc_set2.UserUniforms).alphaTestThreshold)
{
discard_fragment();
}
}
if ((int(ENABLE_STIPPLE_PATTERN_TEST_tmp)!=0))
{
float4 l9_10=gl_FragCoord;
float2 l9_11=floor(mod(l9_10.xy,float2(4.0)));
float l9_12=(mod(dot(l9_11,float2(4.0,1.0))*9.0,16.0)+1.0)/17.0;
if (param_33<l9_12)
{
discard_fragment();
}
}
float4 param_34=FinalColor;
if ((int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
float4 l9_13=param_34;
float4 l9_14=l9_13;
float l9_15=1.0;
if ((((sc_BlendMode_tmp==0)||(sc_BlendMode_tmp==5))||(sc_BlendMode_tmp==14))||(sc_BlendMode_tmp==16))
{
l9_15=l9_14.w;
}
else
{
if (sc_BlendMode_tmp==4)
{
l9_15=fast::clamp(l9_14.w*2.0,0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==8)
{
l9_15=1.0;
}
else
{
if (sc_BlendMode_tmp==1)
{
l9_15=(1.0-dot(l9_14.xyz,float3(0.33333001)))*l9_14.w;
}
else
{
if (sc_BlendMode_tmp==10)
{
l9_15=(1.0-fast::clamp(dot(l9_14.xyz,float3(1.0)),0.0,1.0))*l9_14.w;
}
else
{
if (sc_BlendMode_tmp==9)
{
l9_15=fast::clamp(dot(l9_14.xyz,float3(1.0)),0.0,1.0)*l9_14.w;
}
else
{
if (sc_BlendMode_tmp==2)
{
l9_15=fast::clamp(dot(l9_14.xyz,float3(1.0)),0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==7)
{
l9_15=fast::clamp(dot(l9_14.xyz,float3(1.0)),0.0,1.0)*l9_14.w;
}
else
{
if (sc_BlendMode_tmp==3)
{
l9_15=dot(l9_14.xyz,float3(0.33333001))*l9_14.w;
}
else
{
if (sc_BlendMode_tmp==11)
{
l9_15=1.0-fast::clamp(dot(l9_14.xyz,float3(1.0)),0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==12)
{
l9_15=fast::clamp(dot(l9_14.xyz,float3(1.0)),0.0,1.0);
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
float l9_16=l9_15;
float l9_17=l9_16;
float l9_18=(*sc_set2.sc_DrawCallUBO).sc_ShadowDensity*l9_17;
float3 l9_19=mix((*sc_set2.sc_DrawCallUBO).sc_ShadowColor.xyz,(*sc_set2.sc_DrawCallUBO).sc_ShadowColor.xyz*l9_13.xyz,float3((*sc_set2.sc_DrawCallUBO).sc_ShadowColor.w));
float4 l9_20=float4(l9_19.x,l9_19.y,l9_19.z,l9_18);
param_34=l9_20;
}
else
{
if ((int(sc_RenderAlphaToColor_tmp)!=0))
{
param_34=float4(param_34.w);
}
else
{
if ((int(sc_BlendMode_Custom_tmp)!=0))
{
float4 l9_21=param_34;
float4 l9_22=float4(0.0);
float4 l9_23=float4(0.0);
if ((int(sc_FramebufferFetch_tmp)!=0))
{
float4 l9_24=out.sc_FragData0;
l9_23=l9_24;
}
else
{
float4 l9_25=gl_FragCoord;
float2 l9_26=l9_25.xy*(*sc_set1.sc_CameraUBO).sc_CurrentRenderTargetDims.zw;
float2 l9_27=l9_26;
float2 l9_28=float2(0.0);
if (sc_StereoRenderingMode_tmp==1)
{
int l9_29=1;
int l9_30=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_30=0;
}
else
{
l9_30=in.varStereoViewID;
}
int l9_31=l9_30;
int l9_32=l9_31;
float3 l9_33=float3(l9_27,0.0);
int l9_34=l9_29;
int l9_35=l9_32;
if (l9_34==1)
{
l9_33.y=((2.0*l9_33.y)+float(l9_35))-1.0;
}
float2 l9_36=l9_33.xy;
l9_28=l9_36;
}
else
{
l9_28=l9_27;
}
float2 l9_37=l9_28;
float2 l9_38=l9_37;
float2 l9_39=l9_38;
float2 l9_40=l9_39;
float l9_41=0.0;
int l9_42;
if ((int(sc_ScreenTextureHasSwappedViews_tmp)!=0))
{
int l9_43=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_43=0;
}
else
{
l9_43=in.varStereoViewID;
}
int l9_44=l9_43;
l9_42=1-l9_44;
}
else
{
int l9_45=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_45=0;
}
else
{
l9_45=in.varStereoViewID;
}
int l9_46=l9_45;
l9_42=l9_46;
}
int l9_47=l9_42;
float2 l9_48=l9_40;
int l9_49=sc_ScreenTextureLayout_tmp;
int l9_50=l9_47;
float l9_51=l9_41;
float2 l9_52=l9_48;
int l9_53=l9_49;
int l9_54=l9_50;
float3 l9_55=float3(0.0);
if (l9_53==0)
{
l9_55=float3(l9_52,0.0);
}
else
{
if (l9_53==1)
{
l9_55=float3(l9_52.x,(l9_52.y*0.5)+(0.5-(float(l9_54)*0.5)),0.0);
}
else
{
l9_55=float3(l9_52,float(l9_54));
}
}
float3 l9_56=l9_55;
float3 l9_57=l9_56;
float4 l9_58=sc_set0.sc_ScreenTexture.sample(sc_set0.sc_ScreenTextureSmpSC,l9_57.xy,bias(l9_51));
float4 l9_59=l9_58;
float4 l9_60=l9_59;
l9_23=l9_60;
}
float4 l9_61=l9_23;
float3 l9_62=l9_61.xyz;
float3 l9_63=l9_62;
float3 l9_64=l9_21.xyz;
float3 l9_65=definedBlend(l9_63,l9_64,in.varStereoViewID,(*sc_set2.UserUniforms),sc_set0.intensityTexture,sc_set0.intensityTextureSmpSC);
l9_22=float4(l9_65.x,l9_65.y,l9_65.z,l9_22.w);
float3 l9_66=mix(l9_62,l9_22.xyz,float3(l9_21.w));
l9_22=float4(l9_66.x,l9_66.y,l9_66.z,l9_22.w);
l9_22.w=1.0;
float4 l9_67=l9_22;
param_34=l9_67;
}
else
{
if ((int(sc_Voxelization_tmp)!=0))
{
float4 l9_68=float4(in.varScreenPos.xyz,1.0);
param_34=l9_68;
}
else
{
if ((int(sc_OutputBounds_tmp)!=0))
{
float4 l9_69=gl_FragCoord;
float l9_70=fast::clamp(abs(l9_69.z),0.0,1.0);
float4 l9_71=float4(l9_70,1.0-l9_70,1.0,1.0);
param_34=l9_71;
}
else
{
float4 l9_72=param_34;
float4 l9_73=float4(0.0);
if (sc_BlendMode_tmp==10)
{
l9_73=float4(mix(float3(1.0),l9_72.xyz,float3(l9_72.w)),l9_72.w);
}
else
{
if ((sc_BlendMode_tmp==3)||(sc_BlendMode_tmp==16))
{
float l9_74=l9_72.w;
if (sc_BlendMode_tmp==16)
{
l9_74=fast::clamp(l9_74,0.0,1.0);
}
l9_73=float4(l9_72.xyz*l9_74,l9_74);
}
else
{
l9_73=l9_72;
}
}
float4 l9_75=l9_73;
param_34=l9_75;
}
}
}
}
}
float4 l9_76=param_34;
FinalColor=l9_76;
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
float4 l9_77=float4(0.0);
float4 Cost=l9_77;
if (Cost.w>0.0)
{
FinalColor=Cost;
}
FinalColor=fast::max(FinalColor,float4(0.0));
float4 param_35=FinalColor;
FinalColor=sc_OutputMotionVectorIfNeeded(param_35,in.varPosAndMotion,in.varNormalAndMotion);
float4 param_36=FinalColor;
float4 l9_78=param_36;
float4 l9_79=l9_78;
l9_78=sc_ApplyShadingRateSimulation(l9_79,gl_FragCoord);
if (sc_ShaderCacheConstant_tmp!=0)
{
l9_78.x+=((*sc_set1.sc_CameraUBO).sc_UniformConstants.x*float(sc_ShaderCacheConstant_tmp));
}
out.sc_FragData0=l9_78;
return out;
}
} // FRAGMENT SHADER
