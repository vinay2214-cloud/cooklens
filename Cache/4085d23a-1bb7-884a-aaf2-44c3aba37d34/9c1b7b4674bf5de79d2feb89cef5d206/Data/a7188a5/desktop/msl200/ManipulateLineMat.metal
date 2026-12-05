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
constant bool SC_USE_CLAMP_TO_BORDER_intensityTexture [[function_constant(1)]];
constant bool SC_USE_CLAMP_TO_BORDER_intensityTexture_tmp = is_function_constant_defined(SC_USE_CLAMP_TO_BORDER_intensityTexture) ? SC_USE_CLAMP_TO_BORDER_intensityTexture : false;
constant bool SC_USE_UV_MIN_MAX_intensityTexture [[function_constant(2)]];
constant bool SC_USE_UV_MIN_MAX_intensityTexture_tmp = is_function_constant_defined(SC_USE_UV_MIN_MAX_intensityTexture) ? SC_USE_UV_MIN_MAX_intensityTexture : false;
constant bool SC_USE_UV_TRANSFORM_intensityTexture [[function_constant(3)]];
constant bool SC_USE_UV_TRANSFORM_intensityTexture_tmp = is_function_constant_defined(SC_USE_UV_TRANSFORM_intensityTexture) ? SC_USE_UV_TRANSFORM_intensityTexture : false;
constant bool intensityTextureHasSwappedViews [[function_constant(4)]];
constant bool intensityTextureHasSwappedViews_tmp = is_function_constant_defined(intensityTextureHasSwappedViews) ? intensityTextureHasSwappedViews : false;
constant bool sc_BlendMode_Custom [[function_constant(5)]];
constant bool sc_BlendMode_Custom_tmp = is_function_constant_defined(sc_BlendMode_Custom) ? sc_BlendMode_Custom : false;
constant bool sc_DepthOnly [[function_constant(6)]];
constant bool sc_DepthOnly_tmp = is_function_constant_defined(sc_DepthOnly) ? sc_DepthOnly : false;
constant bool sc_FramebufferFetch [[function_constant(7)]];
constant bool sc_FramebufferFetch_tmp = is_function_constant_defined(sc_FramebufferFetch) ? sc_FramebufferFetch : false;
constant bool sc_MotionVectorsPass [[function_constant(8)]];
constant bool sc_MotionVectorsPass_tmp = is_function_constant_defined(sc_MotionVectorsPass) ? sc_MotionVectorsPass : false;
constant bool sc_OutputBounds [[function_constant(9)]];
constant bool sc_OutputBounds_tmp = is_function_constant_defined(sc_OutputBounds) ? sc_OutputBounds : false;
constant bool sc_ProjectiveShadowsCaster [[function_constant(10)]];
constant bool sc_ProjectiveShadowsCaster_tmp = is_function_constant_defined(sc_ProjectiveShadowsCaster) ? sc_ProjectiveShadowsCaster : false;
constant bool sc_RenderAlphaToColor [[function_constant(11)]];
constant bool sc_RenderAlphaToColor_tmp = is_function_constant_defined(sc_RenderAlphaToColor) ? sc_RenderAlphaToColor : false;
constant bool sc_ScreenTextureHasSwappedViews [[function_constant(12)]];
constant bool sc_ScreenTextureHasSwappedViews_tmp = is_function_constant_defined(sc_ScreenTextureHasSwappedViews) ? sc_ScreenTextureHasSwappedViews : false;
constant bool sc_TAAEnabled [[function_constant(13)]];
constant bool sc_TAAEnabled_tmp = is_function_constant_defined(sc_TAAEnabled) ? sc_TAAEnabled : false;
constant bool sc_VertexBlendingUseNormals [[function_constant(14)]];
constant bool sc_VertexBlendingUseNormals_tmp = is_function_constant_defined(sc_VertexBlendingUseNormals) ? sc_VertexBlendingUseNormals : false;
constant bool sc_VertexBlending [[function_constant(15)]];
constant bool sc_VertexBlending_tmp = is_function_constant_defined(sc_VertexBlending) ? sc_VertexBlending : false;
constant bool sc_Voxelization [[function_constant(16)]];
constant bool sc_Voxelization_tmp = is_function_constant_defined(sc_Voxelization) ? sc_Voxelization : false;
constant int SC_SOFTWARE_WRAP_MODE_U_intensityTexture [[function_constant(17)]];
constant int SC_SOFTWARE_WRAP_MODE_U_intensityTexture_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_U_intensityTexture) ? SC_SOFTWARE_WRAP_MODE_U_intensityTexture : -1;
constant int SC_SOFTWARE_WRAP_MODE_V_intensityTexture [[function_constant(18)]];
constant int SC_SOFTWARE_WRAP_MODE_V_intensityTexture_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_V_intensityTexture) ? SC_SOFTWARE_WRAP_MODE_V_intensityTexture : -1;
constant int intensityTextureLayout [[function_constant(19)]];
constant int intensityTextureLayout_tmp = is_function_constant_defined(intensityTextureLayout) ? intensityTextureLayout : 0;
constant int sc_BlendMode [[function_constant(20)]];
constant int sc_BlendMode_tmp = is_function_constant_defined(sc_BlendMode) ? sc_BlendMode : 0;
constant int sc_DepthBufferMode [[function_constant(21)]];
constant int sc_DepthBufferMode_tmp = is_function_constant_defined(sc_DepthBufferMode) ? sc_DepthBufferMode : 0;
constant int sc_RenderingSpace [[function_constant(22)]];
constant int sc_RenderingSpace_tmp = is_function_constant_defined(sc_RenderingSpace) ? sc_RenderingSpace : -1;
constant int sc_ScreenTextureLayout [[function_constant(23)]];
constant int sc_ScreenTextureLayout_tmp = is_function_constant_defined(sc_ScreenTextureLayout) ? sc_ScreenTextureLayout : 0;
constant int sc_ShaderCacheConstant [[function_constant(24)]];
constant int sc_ShaderCacheConstant_tmp = is_function_constant_defined(sc_ShaderCacheConstant) ? sc_ShaderCacheConstant : 0;
constant int sc_SimulatedShadingRate [[function_constant(25)]];
constant int sc_SimulatedShadingRate_tmp = is_function_constant_defined(sc_SimulatedShadingRate) ? sc_SimulatedShadingRate : 0;
constant int sc_SkinBonesCount [[function_constant(26)]];
constant int sc_SkinBonesCount_tmp = is_function_constant_defined(sc_SkinBonesCount) ? sc_SkinBonesCount : 0;
constant int sc_SoftwareBlendMode [[function_constant(27)]];
constant int sc_SoftwareBlendMode_tmp = is_function_constant_defined(sc_SoftwareBlendMode) ? sc_SoftwareBlendMode : 0;
constant int sc_StereoRenderingMode [[function_constant(28)]];
constant int sc_StereoRenderingMode_tmp = is_function_constant_defined(sc_StereoRenderingMode) ? sc_StereoRenderingMode : 0;
constant int sc_StereoRendering_IsClipDistanceEnabled [[function_constant(29)]];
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
float2 Surface_UVCoord0;
float3 SurfacePosition_WorldSpace;
float3 ViewDirWS;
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
int PreviewNodeID;
float alphaTestThreshold;
float startWidth;
float endWidth;
int visualStyle;
float4 startColor;
float4 endColor;
float maxAlpha;
int Port_Value_N008;
float Port_Input1_N014;
float Port_Value3_N040;
float Port_Value3_N060;
float Port_Position1_N073;
float Port_Value2_N067;
float Port_Position2_N073;
float Port_Position1_N070;
float Port_Position1_N066;
float4 Port_Value0_N077;
float Port_Position1_N077;
float4 Port_Value2_N077;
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
texture2d<float> intensityTexture [[id(0)]];
texture2d<float> sc_ScreenTexture [[id(12)]];
sampler intensityTextureSmpSC [[id(18)]];
sampler sc_ScreenTextureSmpSC [[id(23)]];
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
float3 direction [[attribute(19)]];
float3 prevSegment [[attribute(20)]];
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
sc_Vertex_t v=param;
ssGlobals Globals;
Globals.gTimeElapsed=(*sc_set1.sc_CameraUBO).sc_Time.x;
Globals.gTimeDelta=(*sc_set1.sc_CameraUBO).sc_Time.y;
Globals.Surface_UVCoord0=v.texture0;
Globals.SurfacePosition_WorldSpace=out.varPosAndMotion.xyz;
Globals.ViewDirWS=normalize((*sc_set1.sc_CameraUBO).sc_Camera.position-Globals.SurfacePosition_WorldSpace);
float3 WorldPosition=out.varPosAndMotion.xyz;
float3 WorldNormal=out.varNormalAndMotion.xyz;
float3 WorldTangent=out.varTangent.xyz;
float3 Result_N3=float3(0.0);
float param_1=0.0;
float3 param_2=float3(0.0);
float3 param_3=float3(1.0,0.0,0.0);
ssGlobals param_5=Globals;
float2 l9_155=float2(0.0);
l9_155=param_5.Surface_UVCoord0;
float l9_156=0.0;
float2 l9_157=l9_155;
float l9_158=l9_157.x;
l9_156=l9_158;
param_1=l9_156;
float3 param_4;
if ((param_1*1.0)!=0.0)
{
float3 l9_159=float3(0.0);
l9_159=param_5.SurfacePosition_WorldSpace;
float3 l9_160=float3(0.0);
float l9_161=0.0;
float3 l9_162=float3(0.0);
float3 l9_163=float3(0.0);
ssGlobals l9_164=param_5;
float l9_165=0.0;
bool l9_166=(*sc_set2.UserUniforms).Port_Value_N008!=0;
float l9_167=l9_166 ? 1.001 : 0.001;
l9_167-=0.001;
l9_165=l9_167;
l9_161=l9_165;
float3 l9_168;
if ((l9_161*1.0)!=0.0)
{
float3 l9_169=float3(0.0);
l9_169=l9_164.ViewDirWS;
float3 l9_170=float3(0.0);
l9_170=l9_169;
float3 l9_171=float3(0.0);
float3 l9_172=l9_170;
float l9_173=dot(l9_172,l9_172);
float l9_174;
if (l9_173>0.0)
{
l9_174=1.0/sqrt(l9_173);
}
else
{
l9_174=0.0;
}
float l9_175=l9_174;
float3 l9_176=l9_172*l9_175;
l9_171=l9_176;
float3 l9_177=float3(0.0);
float3 l9_178=float3(in.direction);
l9_177=l9_178;
float3 l9_179=float3(0.0);
l9_179=l9_177;
float3 l9_180=float3(0.0);
float3 l9_181=l9_179;
float l9_182=dot(l9_181,l9_181);
float l9_183;
if (l9_182>0.0)
{
l9_183=1.0/sqrt(l9_182);
}
else
{
l9_183=0.0;
}
float l9_184=l9_183;
float3 l9_185=l9_181*l9_184;
l9_180=l9_185;
float3 l9_186=float3(0.0);
l9_186=cross(l9_171,l9_180);
float3 l9_187=float3(0.0);
float3 l9_188=l9_186;
float l9_189=dot(l9_188,l9_188);
float l9_190;
if (l9_189>0.0)
{
l9_190=1.0/sqrt(l9_189);
}
else
{
l9_190=0.0;
}
float l9_191=l9_190;
float3 l9_192=l9_188*l9_191;
l9_187=l9_192;
float l9_193=0.0;
float l9_194=(*sc_set2.UserUniforms).startWidth;
l9_193=l9_194;
float l9_195=0.0;
l9_195=l9_193;
float2 l9_196=float2(0.0);
l9_196=l9_164.Surface_UVCoord0;
float l9_197=0.0;
float2 l9_198=l9_196;
float l9_199=l9_198.y;
l9_197=l9_199;
float l9_200=0.0;
l9_200=l9_197;
float l9_201=0.0;
l9_201=l9_195*l9_200;
float l9_202=0.0;
float l9_203=(*sc_set2.UserUniforms).endWidth;
l9_202=l9_203;
float l9_204=0.0;
l9_204=l9_202;
float l9_205=0.0;
l9_205=1.0-l9_200;
float l9_206=0.0;
l9_206=l9_204*l9_205;
float l9_207=0.0;
l9_207=l9_201+l9_206;
float l9_208=0.0;
l9_208=l9_207/(*sc_set2.UserUniforms).Port_Input1_N014;
float l9_209=0.0;
l9_209=l9_208;
float l9_210=0.0;
l9_210=l9_209;
float3 l9_211=float3(0.0);
float3 l9_212=float3(in.prevSegment);
l9_211=l9_212;
float3 l9_213=float3(0.0);
l9_213=l9_211;
float3 l9_214=float3(0.0);
float3 l9_215=l9_213;
float l9_216=dot(l9_215,l9_215);
float l9_217;
if (l9_216>0.0)
{
l9_217=1.0/sqrt(l9_216);
}
else
{
l9_217=0.0;
}
float l9_218=l9_217;
float3 l9_219=l9_215*l9_218;
l9_214=l9_219;
float3 l9_220=float3(0.0);
l9_220=cross(l9_170,l9_214);
float l9_221=0.0;
l9_221=dot(l9_187,l9_220);
float l9_222=0.0;
l9_222=l9_210/l9_221;
float3 l9_223=float3(0.0);
l9_223=l9_187*float3(l9_222);
float3 l9_224=float3(0.0);
l9_224=l9_223;
l9_162=l9_224;
l9_168=l9_162;
}
else
{
float3 l9_225=float3(0.0);
float3 l9_226=float3(in.direction);
l9_225=l9_226;
float3 l9_227=float3(0.0);
l9_227=l9_225;
float l9_228=0.0;
float l9_229=0.0;
float3 l9_230=l9_227;
float l9_231=l9_230.x;
float l9_232=l9_230.y;
l9_228=l9_231;
l9_229=l9_232;
float l9_233=0.0;
l9_233=-l9_229;
float3 l9_234=float3(0.0);
l9_234.x=l9_233;
l9_234.y=l9_228;
l9_234.z=(*sc_set2.UserUniforms).Port_Value3_N040;
float l9_235=0.0;
float l9_236=(*sc_set2.UserUniforms).startWidth;
l9_235=l9_236;
float l9_237=0.0;
l9_237=l9_235;
float2 l9_238=float2(0.0);
l9_238=l9_164.Surface_UVCoord0;
float l9_239=0.0;
float2 l9_240=l9_238;
float l9_241=l9_240.y;
l9_239=l9_241;
float l9_242=0.0;
l9_242=l9_239;
float l9_243=0.0;
l9_243=l9_237*l9_242;
float l9_244=0.0;
float l9_245=(*sc_set2.UserUniforms).endWidth;
l9_244=l9_245;
float l9_246=0.0;
l9_246=l9_244;
float l9_247=0.0;
l9_247=1.0-l9_242;
float l9_248=0.0;
l9_248=l9_246*l9_247;
float l9_249=0.0;
l9_249=l9_243+l9_248;
float l9_250=0.0;
l9_250=l9_249/(*sc_set2.UserUniforms).Port_Input1_N014;
float l9_251=0.0;
l9_251=l9_250;
float l9_252=0.0;
l9_252=l9_251;
float3 l9_253=float3(0.0);
float3 l9_254=float3(in.prevSegment);
l9_253=l9_254;
float3 l9_255=float3(0.0);
l9_255=l9_253;
float l9_256=0.0;
float l9_257=0.0;
float3 l9_258=l9_255;
float l9_259=l9_258.x;
float l9_260=l9_258.y;
l9_256=l9_259;
l9_257=l9_260;
float l9_261=0.0;
l9_261=-l9_257;
float3 l9_262=float3(0.0);
l9_262.x=l9_261;
l9_262.y=l9_256;
l9_262.z=(*sc_set2.UserUniforms).Port_Value3_N060;
float l9_263=0.0;
l9_263=dot(l9_234,l9_262);
float l9_264=0.0;
l9_264=l9_252/l9_263;
float3 l9_265=float3(0.0);
l9_265=l9_234*float3(l9_264);
float3 l9_266=float3(0.0);
l9_266=l9_265;
l9_163=l9_266;
l9_168=l9_163;
}
l9_160=l9_168;
float3 l9_267=float3(0.0);
l9_267=l9_159-l9_160;
param_2=l9_267;
param_4=param_2;
}
else
{
float3 l9_268=float3(0.0);
l9_268=param_5.SurfacePosition_WorldSpace;
float3 l9_269=float3(0.0);
float l9_270=0.0;
float3 l9_271=float3(0.0);
float3 l9_272=float3(0.0);
ssGlobals l9_273=param_5;
float l9_274=0.0;
bool l9_275=(*sc_set2.UserUniforms).Port_Value_N008!=0;
float l9_276=l9_275 ? 1.001 : 0.001;
l9_276-=0.001;
l9_274=l9_276;
l9_270=l9_274;
float3 l9_277;
if ((l9_270*1.0)!=0.0)
{
float3 l9_278=float3(0.0);
l9_278=l9_273.ViewDirWS;
float3 l9_279=float3(0.0);
l9_279=l9_278;
float3 l9_280=float3(0.0);
float3 l9_281=l9_279;
float l9_282=dot(l9_281,l9_281);
float l9_283;
if (l9_282>0.0)
{
l9_283=1.0/sqrt(l9_282);
}
else
{
l9_283=0.0;
}
float l9_284=l9_283;
float3 l9_285=l9_281*l9_284;
l9_280=l9_285;
float3 l9_286=float3(0.0);
float3 l9_287=float3(in.direction);
l9_286=l9_287;
float3 l9_288=float3(0.0);
l9_288=l9_286;
float3 l9_289=float3(0.0);
float3 l9_290=l9_288;
float l9_291=dot(l9_290,l9_290);
float l9_292;
if (l9_291>0.0)
{
l9_292=1.0/sqrt(l9_291);
}
else
{
l9_292=0.0;
}
float l9_293=l9_292;
float3 l9_294=l9_290*l9_293;
l9_289=l9_294;
float3 l9_295=float3(0.0);
l9_295=cross(l9_280,l9_289);
float3 l9_296=float3(0.0);
float3 l9_297=l9_295;
float l9_298=dot(l9_297,l9_297);
float l9_299;
if (l9_298>0.0)
{
l9_299=1.0/sqrt(l9_298);
}
else
{
l9_299=0.0;
}
float l9_300=l9_299;
float3 l9_301=l9_297*l9_300;
l9_296=l9_301;
float l9_302=0.0;
float l9_303=(*sc_set2.UserUniforms).startWidth;
l9_302=l9_303;
float l9_304=0.0;
l9_304=l9_302;
float2 l9_305=float2(0.0);
l9_305=l9_273.Surface_UVCoord0;
float l9_306=0.0;
float2 l9_307=l9_305;
float l9_308=l9_307.y;
l9_306=l9_308;
float l9_309=0.0;
l9_309=l9_306;
float l9_310=0.0;
l9_310=l9_304*l9_309;
float l9_311=0.0;
float l9_312=(*sc_set2.UserUniforms).endWidth;
l9_311=l9_312;
float l9_313=0.0;
l9_313=l9_311;
float l9_314=0.0;
l9_314=1.0-l9_309;
float l9_315=0.0;
l9_315=l9_313*l9_314;
float l9_316=0.0;
l9_316=l9_310+l9_315;
float l9_317=0.0;
l9_317=l9_316/(*sc_set2.UserUniforms).Port_Input1_N014;
float l9_318=0.0;
l9_318=l9_317;
float l9_319=0.0;
l9_319=l9_318;
float3 l9_320=float3(0.0);
float3 l9_321=float3(in.prevSegment);
l9_320=l9_321;
float3 l9_322=float3(0.0);
l9_322=l9_320;
float3 l9_323=float3(0.0);
float3 l9_324=l9_322;
float l9_325=dot(l9_324,l9_324);
float l9_326;
if (l9_325>0.0)
{
l9_326=1.0/sqrt(l9_325);
}
else
{
l9_326=0.0;
}
float l9_327=l9_326;
float3 l9_328=l9_324*l9_327;
l9_323=l9_328;
float3 l9_329=float3(0.0);
l9_329=cross(l9_279,l9_323);
float l9_330=0.0;
l9_330=dot(l9_296,l9_329);
float l9_331=0.0;
l9_331=l9_319/l9_330;
float3 l9_332=float3(0.0);
l9_332=l9_296*float3(l9_331);
float3 l9_333=float3(0.0);
l9_333=l9_332;
l9_271=l9_333;
l9_277=l9_271;
}
else
{
float3 l9_334=float3(0.0);
float3 l9_335=float3(in.direction);
l9_334=l9_335;
float3 l9_336=float3(0.0);
l9_336=l9_334;
float l9_337=0.0;
float l9_338=0.0;
float3 l9_339=l9_336;
float l9_340=l9_339.x;
float l9_341=l9_339.y;
l9_337=l9_340;
l9_338=l9_341;
float l9_342=0.0;
l9_342=-l9_338;
float3 l9_343=float3(0.0);
l9_343.x=l9_342;
l9_343.y=l9_337;
l9_343.z=(*sc_set2.UserUniforms).Port_Value3_N040;
float l9_344=0.0;
float l9_345=(*sc_set2.UserUniforms).startWidth;
l9_344=l9_345;
float l9_346=0.0;
l9_346=l9_344;
float2 l9_347=float2(0.0);
l9_347=l9_273.Surface_UVCoord0;
float l9_348=0.0;
float2 l9_349=l9_347;
float l9_350=l9_349.y;
l9_348=l9_350;
float l9_351=0.0;
l9_351=l9_348;
float l9_352=0.0;
l9_352=l9_346*l9_351;
float l9_353=0.0;
float l9_354=(*sc_set2.UserUniforms).endWidth;
l9_353=l9_354;
float l9_355=0.0;
l9_355=l9_353;
float l9_356=0.0;
l9_356=1.0-l9_351;
float l9_357=0.0;
l9_357=l9_355*l9_356;
float l9_358=0.0;
l9_358=l9_352+l9_357;
float l9_359=0.0;
l9_359=l9_358/(*sc_set2.UserUniforms).Port_Input1_N014;
float l9_360=0.0;
l9_360=l9_359;
float l9_361=0.0;
l9_361=l9_360;
float3 l9_362=float3(0.0);
float3 l9_363=float3(in.prevSegment);
l9_362=l9_363;
float3 l9_364=float3(0.0);
l9_364=l9_362;
float l9_365=0.0;
float l9_366=0.0;
float3 l9_367=l9_364;
float l9_368=l9_367.x;
float l9_369=l9_367.y;
l9_365=l9_368;
l9_366=l9_369;
float l9_370=0.0;
l9_370=-l9_366;
float3 l9_371=float3(0.0);
l9_371.x=l9_370;
l9_371.y=l9_365;
l9_371.z=(*sc_set2.UserUniforms).Port_Value3_N060;
float l9_372=0.0;
l9_372=dot(l9_343,l9_371);
float l9_373=0.0;
l9_373=l9_361/l9_372;
float3 l9_374=float3(0.0);
l9_374=l9_343*float3(l9_373);
float3 l9_375=float3(0.0);
l9_375=l9_374;
l9_272=l9_375;
l9_277=l9_272;
}
l9_269=l9_277;
float3 l9_376=float3(0.0);
l9_376=l9_268+l9_269;
param_3=l9_376;
param_4=param_3;
}
Result_N3=param_4;
WorldPosition=Result_N3;
if ((*sc_set2.UserUniforms).PreviewEnabled==1)
{
WorldPosition=out.varPosAndMotion.xyz;
WorldNormal=out.varNormalAndMotion.xyz;
WorldTangent=out.varTangent.xyz;
}
sc_Vertex_t param_6=v;
float3 param_7=WorldPosition;
float3 param_8=WorldNormal;
float3 param_9=WorldTangent;
float4 param_10=v.position;
out.varPosAndMotion=float4(param_7.x,param_7.y,param_7.z,out.varPosAndMotion.w);
float3 l9_377=normalize(param_8);
out.varNormalAndMotion=float4(l9_377.x,l9_377.y,l9_377.z,out.varNormalAndMotion.w);
float3 l9_378=normalize(param_9);
out.varTangent=float4(l9_378.x,l9_378.y,l9_378.z,out.varTangent.w);
out.varTangent.w=in.tangent.w;
float4 l9_379=float4(0.0);
if (sc_RenderingSpace_tmp==3)
{
l9_379=param_10;
}
else
{
if (sc_RenderingSpace_tmp==4)
{
int l9_380=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_380=0;
}
else
{
l9_380=gl_InstanceIndex%2;
}
int l9_381=l9_380;
l9_379=(((*sc_set1.sc_CameraUBO).sc_ViewMatrixArray[l9_381]*(*sc_set2.sc_DrawCallUBO).sc_ModelMatrix)*param_6.position)*float4(1.0/(*sc_set1.sc_CameraUBO).sc_Camera.aspect,1.0,1.0,1.0);
}
else
{
if (sc_RenderingSpace_tmp==2)
{
int l9_382=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_382=0;
}
else
{
l9_382=gl_InstanceIndex%2;
}
int l9_383=l9_382;
l9_379=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_383]*float4(out.varPosAndMotion.xyz,1.0);
}
else
{
if (sc_RenderingSpace_tmp==1)
{
int l9_384=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_384=0;
}
else
{
l9_384=gl_InstanceIndex%2;
}
int l9_385=l9_384;
l9_379=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_385]*float4(out.varPosAndMotion.xyz,1.0);
}
}
}
}
out.varTex01=float4(param_6.texture0,param_6.texture1);
float4 l9_386=l9_379;
if (sc_DepthBufferMode_tmp==1)
{
int l9_387=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_387=0;
}
else
{
l9_387=gl_InstanceIndex%2;
}
int l9_388=l9_387;
if ((*sc_set1.sc_CameraUBO).sc_ProjectionMatrixArray[l9_388][2].w!=0.0)
{
float l9_389=2.0/log2((*sc_set1.sc_CameraUBO).sc_Camera.clipPlanes.y+1.0);
l9_386.z=((log2(fast::max((*sc_set1.sc_CameraUBO).sc_Camera.clipPlanes.x,1.0+l9_386.w))*l9_389)-1.0)*l9_386.w;
}
}
float4 l9_390=l9_386;
l9_379=l9_390;
float4 l9_391=l9_379;
if ((int(sc_TAAEnabled_tmp)!=0))
{
float2 l9_392=l9_391.xy+((*sc_set2.UserUniforms).sc_TAAJitterOffset*l9_391.w);
l9_391=float4(l9_392.x,l9_392.y,l9_391.z,l9_391.w);
}
float4 l9_393=l9_391;
l9_379=l9_393;
float4 l9_394=l9_379;
sc_SetClipPosition(l9_394,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
if ((int(sc_Voxelization_tmp)!=0))
{
sc_Vertex_t l9_395=param_6;
sc_Vertex_t l9_396=l9_395;
if ((int(sc_VertexBlending_tmp)!=0))
{
if ((int(sc_VertexBlendingUseNormals_tmp)!=0))
{
sc_Vertex_t l9_397=l9_396;
float3 l9_398=in.blendShape0Pos;
float3 l9_399=in.blendShape0Normal;
float l9_400=(*sc_set2.sc_DrawCallUBO).weights0.x;
sc_Vertex_t l9_401=l9_397;
float3 l9_402=l9_398;
float l9_403=l9_400;
float3 l9_404=l9_401.position.xyz+(l9_402*l9_403);
l9_401.position=float4(l9_404.x,l9_404.y,l9_404.z,l9_401.position.w);
l9_397=l9_401;
l9_397.normal+=(l9_399*l9_400);
l9_396=l9_397;
sc_Vertex_t l9_405=l9_396;
float3 l9_406=in.blendShape1Pos;
float3 l9_407=in.blendShape1Normal;
float l9_408=(*sc_set2.sc_DrawCallUBO).weights0.y;
sc_Vertex_t l9_409=l9_405;
float3 l9_410=l9_406;
float l9_411=l9_408;
float3 l9_412=l9_409.position.xyz+(l9_410*l9_411);
l9_409.position=float4(l9_412.x,l9_412.y,l9_412.z,l9_409.position.w);
l9_405=l9_409;
l9_405.normal+=(l9_407*l9_408);
l9_396=l9_405;
sc_Vertex_t l9_413=l9_396;
float3 l9_414=in.blendShape2Pos;
float3 l9_415=in.blendShape2Normal;
float l9_416=(*sc_set2.sc_DrawCallUBO).weights0.z;
sc_Vertex_t l9_417=l9_413;
float3 l9_418=l9_414;
float l9_419=l9_416;
float3 l9_420=l9_417.position.xyz+(l9_418*l9_419);
l9_417.position=float4(l9_420.x,l9_420.y,l9_420.z,l9_417.position.w);
l9_413=l9_417;
l9_413.normal+=(l9_415*l9_416);
l9_396=l9_413;
}
else
{
sc_Vertex_t l9_421=l9_396;
float3 l9_422=in.blendShape0Pos;
float l9_423=(*sc_set2.sc_DrawCallUBO).weights0.x;
float3 l9_424=l9_421.position.xyz+(l9_422*l9_423);
l9_421.position=float4(l9_424.x,l9_424.y,l9_424.z,l9_421.position.w);
l9_396=l9_421;
sc_Vertex_t l9_425=l9_396;
float3 l9_426=in.blendShape1Pos;
float l9_427=(*sc_set2.sc_DrawCallUBO).weights0.y;
float3 l9_428=l9_425.position.xyz+(l9_426*l9_427);
l9_425.position=float4(l9_428.x,l9_428.y,l9_428.z,l9_425.position.w);
l9_396=l9_425;
sc_Vertex_t l9_429=l9_396;
float3 l9_430=in.blendShape2Pos;
float l9_431=(*sc_set2.sc_DrawCallUBO).weights0.z;
float3 l9_432=l9_429.position.xyz+(l9_430*l9_431);
l9_429.position=float4(l9_432.x,l9_432.y,l9_432.z,l9_429.position.w);
l9_396=l9_429;
sc_Vertex_t l9_433=l9_396;
float3 l9_434=in.blendShape3Pos;
float l9_435=(*sc_set2.sc_DrawCallUBO).weights0.w;
float3 l9_436=l9_433.position.xyz+(l9_434*l9_435);
l9_433.position=float4(l9_436.x,l9_436.y,l9_436.z,l9_433.position.w);
l9_396=l9_433;
sc_Vertex_t l9_437=l9_396;
float3 l9_438=in.blendShape4Pos;
float l9_439=(*sc_set2.sc_DrawCallUBO).weights1.x;
float3 l9_440=l9_437.position.xyz+(l9_438*l9_439);
l9_437.position=float4(l9_440.x,l9_440.y,l9_440.z,l9_437.position.w);
l9_396=l9_437;
sc_Vertex_t l9_441=l9_396;
float3 l9_442=in.blendShape5Pos;
float l9_443=(*sc_set2.sc_DrawCallUBO).weights1.y;
float3 l9_444=l9_441.position.xyz+(l9_442*l9_443);
l9_441.position=float4(l9_444.x,l9_444.y,l9_444.z,l9_441.position.w);
l9_396=l9_441;
}
}
l9_395=l9_396;
sc_Vertex_t l9_445=l9_395;
float4 l9_446=l9_445.position;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_447=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_447=float4(1.0,fract(in.boneData.yzw));
l9_447.x-=dot(l9_447.yzw,float3(1.0));
}
float4 l9_448=l9_447;
float4 l9_449=l9_448;
int l9_450=int(in.boneData.x);
int l9_451=int(in.boneData.y);
int l9_452=int(in.boneData.z);
int l9_453=int(in.boneData.w);
int l9_454=l9_450;
float4 l9_455=l9_446;
float3 l9_456=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_457=l9_454;
float4 l9_458=(*sc_set2.sc_BonesUBO).sc_Bones[l9_457].boneMatrix[0];
float4 l9_459=(*sc_set2.sc_BonesUBO).sc_Bones[l9_457].boneMatrix[1];
float4 l9_460=(*sc_set2.sc_BonesUBO).sc_Bones[l9_457].boneMatrix[2];
float4 l9_461[3];
l9_461[0]=l9_458;
l9_461[1]=l9_459;
l9_461[2]=l9_460;
l9_456=float3(dot(l9_455,l9_461[0]),dot(l9_455,l9_461[1]),dot(l9_455,l9_461[2]));
}
else
{
l9_456=l9_455.xyz;
}
float3 l9_462=l9_456;
float3 l9_463=l9_462;
float l9_464=l9_449.x;
int l9_465=l9_451;
float4 l9_466=l9_446;
float3 l9_467=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_468=l9_465;
float4 l9_469=(*sc_set2.sc_BonesUBO).sc_Bones[l9_468].boneMatrix[0];
float4 l9_470=(*sc_set2.sc_BonesUBO).sc_Bones[l9_468].boneMatrix[1];
float4 l9_471=(*sc_set2.sc_BonesUBO).sc_Bones[l9_468].boneMatrix[2];
float4 l9_472[3];
l9_472[0]=l9_469;
l9_472[1]=l9_470;
l9_472[2]=l9_471;
l9_467=float3(dot(l9_466,l9_472[0]),dot(l9_466,l9_472[1]),dot(l9_466,l9_472[2]));
}
else
{
l9_467=l9_466.xyz;
}
float3 l9_473=l9_467;
float3 l9_474=l9_473;
float l9_475=l9_449.y;
int l9_476=l9_452;
float4 l9_477=l9_446;
float3 l9_478=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_479=l9_476;
float4 l9_480=(*sc_set2.sc_BonesUBO).sc_Bones[l9_479].boneMatrix[0];
float4 l9_481=(*sc_set2.sc_BonesUBO).sc_Bones[l9_479].boneMatrix[1];
float4 l9_482=(*sc_set2.sc_BonesUBO).sc_Bones[l9_479].boneMatrix[2];
float4 l9_483[3];
l9_483[0]=l9_480;
l9_483[1]=l9_481;
l9_483[2]=l9_482;
l9_478=float3(dot(l9_477,l9_483[0]),dot(l9_477,l9_483[1]),dot(l9_477,l9_483[2]));
}
else
{
l9_478=l9_477.xyz;
}
float3 l9_484=l9_478;
float3 l9_485=l9_484;
float l9_486=l9_449.z;
int l9_487=l9_453;
float4 l9_488=l9_446;
float3 l9_489=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_490=l9_487;
float4 l9_491=(*sc_set2.sc_BonesUBO).sc_Bones[l9_490].boneMatrix[0];
float4 l9_492=(*sc_set2.sc_BonesUBO).sc_Bones[l9_490].boneMatrix[1];
float4 l9_493=(*sc_set2.sc_BonesUBO).sc_Bones[l9_490].boneMatrix[2];
float4 l9_494[3];
l9_494[0]=l9_491;
l9_494[1]=l9_492;
l9_494[2]=l9_493;
l9_489=float3(dot(l9_488,l9_494[0]),dot(l9_488,l9_494[1]),dot(l9_488,l9_494[2]));
}
else
{
l9_489=l9_488.xyz;
}
float3 l9_495=l9_489;
float3 l9_496=(((l9_463*l9_464)+(l9_474*l9_475))+(l9_485*l9_486))+(l9_495*l9_449.w);
l9_446=float4(l9_496.x,l9_496.y,l9_496.z,l9_446.w);
}
l9_445.position=l9_446;
float3 l9_497=l9_445.normal;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_498=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_498=float4(1.0,fract(in.boneData.yzw));
l9_498.x-=dot(l9_498.yzw,float3(1.0));
}
float4 l9_499=l9_498;
float4 l9_500=l9_499;
int l9_501=int(in.boneData.x);
int l9_502=int(in.boneData.y);
int l9_503=int(in.boneData.z);
int l9_504=int(in.boneData.w);
int l9_505=l9_501;
float3x3 l9_506=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_505].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_505].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_505].normalMatrix[2].xyz));
float3x3 l9_507=l9_506;
float3x3 l9_508=l9_507;
int l9_509=l9_502;
float3x3 l9_510=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_509].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_509].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_509].normalMatrix[2].xyz));
float3x3 l9_511=l9_510;
float3x3 l9_512=l9_511;
int l9_513=l9_503;
float3x3 l9_514=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_513].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_513].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_513].normalMatrix[2].xyz));
float3x3 l9_515=l9_514;
float3x3 l9_516=l9_515;
int l9_517=l9_504;
float3x3 l9_518=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_517].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_517].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_517].normalMatrix[2].xyz));
float3x3 l9_519=l9_518;
float3x3 l9_520=l9_519;
l9_497=((((l9_508*l9_497)*l9_500.x)+((l9_512*l9_497)*l9_500.y))+((l9_516*l9_497)*l9_500.z))+((l9_520*l9_497)*l9_500.w);
}
l9_445.normal=l9_497;
float3 l9_521=l9_445.tangent;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_522=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_522=float4(1.0,fract(in.boneData.yzw));
l9_522.x-=dot(l9_522.yzw,float3(1.0));
}
float4 l9_523=l9_522;
float4 l9_524=l9_523;
int l9_525=int(in.boneData.x);
int l9_526=int(in.boneData.y);
int l9_527=int(in.boneData.z);
int l9_528=int(in.boneData.w);
int l9_529=l9_525;
float3x3 l9_530=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_529].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_529].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_529].normalMatrix[2].xyz));
float3x3 l9_531=l9_530;
float3x3 l9_532=l9_531;
int l9_533=l9_526;
float3x3 l9_534=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_533].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_533].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_533].normalMatrix[2].xyz));
float3x3 l9_535=l9_534;
float3x3 l9_536=l9_535;
int l9_537=l9_527;
float3x3 l9_538=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_537].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_537].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_537].normalMatrix[2].xyz));
float3x3 l9_539=l9_538;
float3x3 l9_540=l9_539;
int l9_541=l9_528;
float3x3 l9_542=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_541].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_541].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_541].normalMatrix[2].xyz));
float3x3 l9_543=l9_542;
float3x3 l9_544=l9_543;
l9_521=((((l9_532*l9_521)*l9_524.x)+((l9_536*l9_521)*l9_524.y))+((l9_540*l9_521)*l9_524.z))+((l9_544*l9_521)*l9_524.w);
}
l9_445.tangent=l9_521;
l9_395=l9_445;
float l9_545=(*sc_set2.UserUniforms).voxelization_params_0.y;
float l9_546=(*sc_set2.UserUniforms).voxelization_params_0.z;
float l9_547=(*sc_set2.UserUniforms).voxelization_params_0.w;
float l9_548=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.x;
float l9_549=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.y;
float l9_550=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.z;
float l9_551=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.w;
float l9_552=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.x;
float l9_553=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.y;
float3 l9_554=(*sc_set2.UserUniforms).voxelization_params_camera_pos;
float l9_555=l9_545/l9_546;
int l9_556=sc_GetLocalInstanceID(gl_InstanceIndex);
l9_395.position=(*sc_set2.UserUniforms).sc_ModelMatrixVoxelization*l9_395.position;
float3 l9_557=l9_395.position.xyz;
float3 l9_558=float3(float(l9_556%int(l9_547))*l9_545,float(l9_556/int(l9_547))*l9_545,(float(l9_556)*l9_555)+l9_552);
float3 l9_559=l9_557+l9_558;
float4 l9_560=float4(l9_559-l9_554,1.0);
float l9_561=l9_548;
float l9_562=l9_549;
float l9_563=l9_550;
float l9_564=l9_551;
float l9_565=l9_552;
float l9_566=l9_553;
float4x4 l9_567=float4x4(float4(2.0/(l9_562-l9_561),0.0,0.0,(-(l9_562+l9_561))/(l9_562-l9_561)),float4(0.0,2.0/(l9_564-l9_563),0.0,(-(l9_564+l9_563))/(l9_564-l9_563)),float4(0.0,0.0,(-2.0)/(l9_566-l9_565),(-(l9_566+l9_565))/(l9_566-l9_565)),float4(0.0,0.0,0.0,1.0));
float4x4 l9_568=l9_567;
float4 l9_569=l9_568*l9_560;
l9_569.w=1.0;
out.varScreenPos=l9_569;
float4 l9_570=l9_569*1.0;
sc_SetClipPosition(l9_570,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
param_6=l9_395;
}
else
{
if ((int(sc_OutputBounds_tmp)!=0))
{
sc_Vertex_t l9_571=param_6;
sc_Vertex_t l9_572=l9_571;
if ((int(sc_VertexBlending_tmp)!=0))
{
if ((int(sc_VertexBlendingUseNormals_tmp)!=0))
{
sc_Vertex_t l9_573=l9_572;
float3 l9_574=in.blendShape0Pos;
float3 l9_575=in.blendShape0Normal;
float l9_576=(*sc_set2.sc_DrawCallUBO).weights0.x;
sc_Vertex_t l9_577=l9_573;
float3 l9_578=l9_574;
float l9_579=l9_576;
float3 l9_580=l9_577.position.xyz+(l9_578*l9_579);
l9_577.position=float4(l9_580.x,l9_580.y,l9_580.z,l9_577.position.w);
l9_573=l9_577;
l9_573.normal+=(l9_575*l9_576);
l9_572=l9_573;
sc_Vertex_t l9_581=l9_572;
float3 l9_582=in.blendShape1Pos;
float3 l9_583=in.blendShape1Normal;
float l9_584=(*sc_set2.sc_DrawCallUBO).weights0.y;
sc_Vertex_t l9_585=l9_581;
float3 l9_586=l9_582;
float l9_587=l9_584;
float3 l9_588=l9_585.position.xyz+(l9_586*l9_587);
l9_585.position=float4(l9_588.x,l9_588.y,l9_588.z,l9_585.position.w);
l9_581=l9_585;
l9_581.normal+=(l9_583*l9_584);
l9_572=l9_581;
sc_Vertex_t l9_589=l9_572;
float3 l9_590=in.blendShape2Pos;
float3 l9_591=in.blendShape2Normal;
float l9_592=(*sc_set2.sc_DrawCallUBO).weights0.z;
sc_Vertex_t l9_593=l9_589;
float3 l9_594=l9_590;
float l9_595=l9_592;
float3 l9_596=l9_593.position.xyz+(l9_594*l9_595);
l9_593.position=float4(l9_596.x,l9_596.y,l9_596.z,l9_593.position.w);
l9_589=l9_593;
l9_589.normal+=(l9_591*l9_592);
l9_572=l9_589;
}
else
{
sc_Vertex_t l9_597=l9_572;
float3 l9_598=in.blendShape0Pos;
float l9_599=(*sc_set2.sc_DrawCallUBO).weights0.x;
float3 l9_600=l9_597.position.xyz+(l9_598*l9_599);
l9_597.position=float4(l9_600.x,l9_600.y,l9_600.z,l9_597.position.w);
l9_572=l9_597;
sc_Vertex_t l9_601=l9_572;
float3 l9_602=in.blendShape1Pos;
float l9_603=(*sc_set2.sc_DrawCallUBO).weights0.y;
float3 l9_604=l9_601.position.xyz+(l9_602*l9_603);
l9_601.position=float4(l9_604.x,l9_604.y,l9_604.z,l9_601.position.w);
l9_572=l9_601;
sc_Vertex_t l9_605=l9_572;
float3 l9_606=in.blendShape2Pos;
float l9_607=(*sc_set2.sc_DrawCallUBO).weights0.z;
float3 l9_608=l9_605.position.xyz+(l9_606*l9_607);
l9_605.position=float4(l9_608.x,l9_608.y,l9_608.z,l9_605.position.w);
l9_572=l9_605;
sc_Vertex_t l9_609=l9_572;
float3 l9_610=in.blendShape3Pos;
float l9_611=(*sc_set2.sc_DrawCallUBO).weights0.w;
float3 l9_612=l9_609.position.xyz+(l9_610*l9_611);
l9_609.position=float4(l9_612.x,l9_612.y,l9_612.z,l9_609.position.w);
l9_572=l9_609;
sc_Vertex_t l9_613=l9_572;
float3 l9_614=in.blendShape4Pos;
float l9_615=(*sc_set2.sc_DrawCallUBO).weights1.x;
float3 l9_616=l9_613.position.xyz+(l9_614*l9_615);
l9_613.position=float4(l9_616.x,l9_616.y,l9_616.z,l9_613.position.w);
l9_572=l9_613;
sc_Vertex_t l9_617=l9_572;
float3 l9_618=in.blendShape5Pos;
float l9_619=(*sc_set2.sc_DrawCallUBO).weights1.y;
float3 l9_620=l9_617.position.xyz+(l9_618*l9_619);
l9_617.position=float4(l9_620.x,l9_620.y,l9_620.z,l9_617.position.w);
l9_572=l9_617;
}
}
l9_571=l9_572;
sc_Vertex_t l9_621=l9_571;
float4 l9_622=l9_621.position;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_623=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_623=float4(1.0,fract(in.boneData.yzw));
l9_623.x-=dot(l9_623.yzw,float3(1.0));
}
float4 l9_624=l9_623;
float4 l9_625=l9_624;
int l9_626=int(in.boneData.x);
int l9_627=int(in.boneData.y);
int l9_628=int(in.boneData.z);
int l9_629=int(in.boneData.w);
int l9_630=l9_626;
float4 l9_631=l9_622;
float3 l9_632=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_633=l9_630;
float4 l9_634=(*sc_set2.sc_BonesUBO).sc_Bones[l9_633].boneMatrix[0];
float4 l9_635=(*sc_set2.sc_BonesUBO).sc_Bones[l9_633].boneMatrix[1];
float4 l9_636=(*sc_set2.sc_BonesUBO).sc_Bones[l9_633].boneMatrix[2];
float4 l9_637[3];
l9_637[0]=l9_634;
l9_637[1]=l9_635;
l9_637[2]=l9_636;
l9_632=float3(dot(l9_631,l9_637[0]),dot(l9_631,l9_637[1]),dot(l9_631,l9_637[2]));
}
else
{
l9_632=l9_631.xyz;
}
float3 l9_638=l9_632;
float3 l9_639=l9_638;
float l9_640=l9_625.x;
int l9_641=l9_627;
float4 l9_642=l9_622;
float3 l9_643=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_644=l9_641;
float4 l9_645=(*sc_set2.sc_BonesUBO).sc_Bones[l9_644].boneMatrix[0];
float4 l9_646=(*sc_set2.sc_BonesUBO).sc_Bones[l9_644].boneMatrix[1];
float4 l9_647=(*sc_set2.sc_BonesUBO).sc_Bones[l9_644].boneMatrix[2];
float4 l9_648[3];
l9_648[0]=l9_645;
l9_648[1]=l9_646;
l9_648[2]=l9_647;
l9_643=float3(dot(l9_642,l9_648[0]),dot(l9_642,l9_648[1]),dot(l9_642,l9_648[2]));
}
else
{
l9_643=l9_642.xyz;
}
float3 l9_649=l9_643;
float3 l9_650=l9_649;
float l9_651=l9_625.y;
int l9_652=l9_628;
float4 l9_653=l9_622;
float3 l9_654=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_655=l9_652;
float4 l9_656=(*sc_set2.sc_BonesUBO).sc_Bones[l9_655].boneMatrix[0];
float4 l9_657=(*sc_set2.sc_BonesUBO).sc_Bones[l9_655].boneMatrix[1];
float4 l9_658=(*sc_set2.sc_BonesUBO).sc_Bones[l9_655].boneMatrix[2];
float4 l9_659[3];
l9_659[0]=l9_656;
l9_659[1]=l9_657;
l9_659[2]=l9_658;
l9_654=float3(dot(l9_653,l9_659[0]),dot(l9_653,l9_659[1]),dot(l9_653,l9_659[2]));
}
else
{
l9_654=l9_653.xyz;
}
float3 l9_660=l9_654;
float3 l9_661=l9_660;
float l9_662=l9_625.z;
int l9_663=l9_629;
float4 l9_664=l9_622;
float3 l9_665=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_666=l9_663;
float4 l9_667=(*sc_set2.sc_BonesUBO).sc_Bones[l9_666].boneMatrix[0];
float4 l9_668=(*sc_set2.sc_BonesUBO).sc_Bones[l9_666].boneMatrix[1];
float4 l9_669=(*sc_set2.sc_BonesUBO).sc_Bones[l9_666].boneMatrix[2];
float4 l9_670[3];
l9_670[0]=l9_667;
l9_670[1]=l9_668;
l9_670[2]=l9_669;
l9_665=float3(dot(l9_664,l9_670[0]),dot(l9_664,l9_670[1]),dot(l9_664,l9_670[2]));
}
else
{
l9_665=l9_664.xyz;
}
float3 l9_671=l9_665;
float3 l9_672=(((l9_639*l9_640)+(l9_650*l9_651))+(l9_661*l9_662))+(l9_671*l9_625.w);
l9_622=float4(l9_672.x,l9_672.y,l9_672.z,l9_622.w);
}
l9_621.position=l9_622;
float3 l9_673=l9_621.normal;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_674=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_674=float4(1.0,fract(in.boneData.yzw));
l9_674.x-=dot(l9_674.yzw,float3(1.0));
}
float4 l9_675=l9_674;
float4 l9_676=l9_675;
int l9_677=int(in.boneData.x);
int l9_678=int(in.boneData.y);
int l9_679=int(in.boneData.z);
int l9_680=int(in.boneData.w);
int l9_681=l9_677;
float3x3 l9_682=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_681].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_681].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_681].normalMatrix[2].xyz));
float3x3 l9_683=l9_682;
float3x3 l9_684=l9_683;
int l9_685=l9_678;
float3x3 l9_686=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_685].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_685].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_685].normalMatrix[2].xyz));
float3x3 l9_687=l9_686;
float3x3 l9_688=l9_687;
int l9_689=l9_679;
float3x3 l9_690=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_689].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_689].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_689].normalMatrix[2].xyz));
float3x3 l9_691=l9_690;
float3x3 l9_692=l9_691;
int l9_693=l9_680;
float3x3 l9_694=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_693].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_693].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_693].normalMatrix[2].xyz));
float3x3 l9_695=l9_694;
float3x3 l9_696=l9_695;
l9_673=((((l9_684*l9_673)*l9_676.x)+((l9_688*l9_673)*l9_676.y))+((l9_692*l9_673)*l9_676.z))+((l9_696*l9_673)*l9_676.w);
}
l9_621.normal=l9_673;
float3 l9_697=l9_621.tangent;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_698=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_698=float4(1.0,fract(in.boneData.yzw));
l9_698.x-=dot(l9_698.yzw,float3(1.0));
}
float4 l9_699=l9_698;
float4 l9_700=l9_699;
int l9_701=int(in.boneData.x);
int l9_702=int(in.boneData.y);
int l9_703=int(in.boneData.z);
int l9_704=int(in.boneData.w);
int l9_705=l9_701;
float3x3 l9_706=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_705].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_705].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_705].normalMatrix[2].xyz));
float3x3 l9_707=l9_706;
float3x3 l9_708=l9_707;
int l9_709=l9_702;
float3x3 l9_710=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_709].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_709].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_709].normalMatrix[2].xyz));
float3x3 l9_711=l9_710;
float3x3 l9_712=l9_711;
int l9_713=l9_703;
float3x3 l9_714=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_713].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_713].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_713].normalMatrix[2].xyz));
float3x3 l9_715=l9_714;
float3x3 l9_716=l9_715;
int l9_717=l9_704;
float3x3 l9_718=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_717].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_717].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_717].normalMatrix[2].xyz));
float3x3 l9_719=l9_718;
float3x3 l9_720=l9_719;
l9_697=((((l9_708*l9_697)*l9_700.x)+((l9_712*l9_697)*l9_700.y))+((l9_716*l9_697)*l9_700.z))+((l9_720*l9_697)*l9_700.w);
}
l9_621.tangent=l9_697;
l9_571=l9_621;
float3 l9_721=(*sc_set2.UserUniforms).voxelization_params_camera_pos;
float2 l9_722=((l9_571.position.xy/float2(l9_571.position.w))*0.5)+float2(0.5);
out.varTex01=float4(l9_722.x,l9_722.y,out.varTex01.z,out.varTex01.w);
l9_571.position=(*sc_set2.UserUniforms).sc_ModelMatrixVoxelization*l9_571.position;
float3 l9_723=l9_571.position.xyz-l9_721;
l9_571.position=float4(l9_723.x,l9_723.y,l9_723.z,l9_571.position.w);
out.varPosAndMotion=float4(l9_571.position.xyz.x,l9_571.position.xyz.y,l9_571.position.xyz.z,out.varPosAndMotion.w);
float3 l9_724=normalize(l9_571.normal);
out.varNormalAndMotion=float4(l9_724.x,l9_724.y,l9_724.z,out.varNormalAndMotion.w);
float l9_725=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.x;
float l9_726=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.y;
float l9_727=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.z;
float l9_728=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.w;
float l9_729=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.x;
float l9_730=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.y;
float l9_731=l9_725;
float l9_732=l9_726;
float l9_733=l9_727;
float l9_734=l9_728;
float l9_735=l9_729;
float l9_736=l9_730;
float4x4 l9_737=float4x4(float4(2.0/(l9_732-l9_731),0.0,0.0,(-(l9_732+l9_731))/(l9_732-l9_731)),float4(0.0,2.0/(l9_734-l9_733),0.0,(-(l9_734+l9_733))/(l9_734-l9_733)),float4(0.0,0.0,(-2.0)/(l9_736-l9_735),(-(l9_736+l9_735))/(l9_736-l9_735)),float4(0.0,0.0,0.0,1.0));
float4x4 l9_738=l9_737;
float4 l9_739=float4(0.0);
float3 l9_740=(l9_738*l9_571.position).xyz;
l9_739=float4(l9_740.x,l9_740.y,l9_740.z,l9_739.w);
l9_739.w=1.0;
out.varScreenPos=l9_739;
float4 l9_741=l9_739*1.0;
float4 l9_742=l9_741;
sc_SetClipPosition(l9_742,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
param_6=l9_571;
}
}
v=param_6;
float3 param_11=out.varPosAndMotion.xyz;
if ((int(sc_MotionVectorsPass_tmp)!=0))
{
float4 l9_743=((*sc_set2.UserUniforms).sc_PrevFrameModelMatrix*(*sc_set2.sc_DrawCallUBO).sc_ModelMatrixInverse)*float4(param_11,1.0);
float3 l9_744=param_11;
float3 l9_745=l9_743.xyz;
if ((int(sc_MotionVectorsPass_tmp)!=0))
{
int l9_746=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_746=0;
}
else
{
l9_746=gl_InstanceIndex%2;
}
int l9_747=l9_746;
float4 l9_748=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_747]*float4(l9_744,1.0);
float2 l9_749=l9_748.xy/float2(l9_748.w);
l9_748=float4(l9_749.x,l9_749.y,l9_748.z,l9_748.w);
int l9_750=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_750=0;
}
else
{
l9_750=gl_InstanceIndex%2;
}
int l9_751=l9_750;
float4 l9_752=(*sc_set1.sc_CameraUBO).sc_PrevFrameViewProjectionMatrixArray[l9_751]*float4(l9_745,1.0);
float2 l9_753=l9_752.xy/float2(l9_752.w);
l9_752=float4(l9_753.x,l9_753.y,l9_752.z,l9_752.w);
float2 l9_754=(l9_748.xy-l9_752.xy)*0.5;
out.varPosAndMotion.w=l9_754.x;
out.varNormalAndMotion.w=l9_754.y;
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
float2 Surface_UVCoord0;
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
int PreviewNodeID;
float alphaTestThreshold;
float startWidth;
float endWidth;
int visualStyle;
float4 startColor;
float4 endColor;
float maxAlpha;
int Port_Value_N008;
float Port_Input1_N014;
float Port_Value3_N040;
float Port_Value3_N060;
float Port_Position1_N073;
float Port_Value2_N067;
float Port_Position2_N073;
float Port_Position1_N070;
float Port_Position1_N066;
float4 Port_Value0_N077;
float Port_Position1_N077;
float4 Port_Value2_N077;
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
texture2d<float> intensityTexture [[id(0)]];
texture2d<float> sc_ScreenTexture [[id(12)]];
sampler intensityTextureSmpSC [[id(18)]];
sampler sc_ScreenTextureSmpSC [[id(23)]];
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
Globals.Surface_UVCoord0=in.varTex01.xy;
float4 Result_N37=float4(0.0);
float param=0.0;
float4 param_1=float4(0.0);
float4 param_2=float4(0.0);
float4 param_3=float4(0.0);
float4 param_4=float4(0.0);
float4 param_5=float4(0.0);
float4 param_6=float4(0.0);
ssGlobals param_8=Globals;
float l9_0=0.0;
float l9_1=float((*sc_set2.UserUniforms).visualStyle);
l9_0=l9_1;
float l9_2=0.0;
l9_2=l9_0;
param=l9_2;
param=floor(param);
float4 param_7;
if (param==0.0)
{
float4 l9_3=float4(0.0);
float4 l9_4=(*sc_set2.UserUniforms).startColor;
l9_3=l9_4;
float4 l9_5=float4(0.0);
l9_5=l9_3;
float4 l9_6=float4(0.0);
float4 l9_7=(*sc_set2.UserUniforms).endColor;
l9_6=l9_7;
float4 l9_8=float4(0.0);
l9_8=l9_6;
float2 l9_9=float2(0.0);
l9_9=param_8.Surface_UVCoord0;
float l9_10=0.0;
float2 l9_11=l9_9;
float l9_12=l9_11.y;
l9_10=l9_12;
float l9_13=0.0;
l9_13=l9_10;
float4 l9_14=float4(0.0);
l9_14=mix(l9_5,l9_8,float4(l9_13));
float l9_15=0.0;
float l9_16=(*sc_set2.UserUniforms).maxAlpha;
l9_15=l9_16;
float l9_17=0.0;
l9_17=fast::clamp(l9_15,0.0,1.0);
float4 l9_18=float4(0.0);
l9_18=float4(l9_14.xyz.x,l9_14.xyz.y,l9_14.xyz.z,l9_18.w);
l9_18.w=l9_17;
param_1=l9_18;
param_7=param_1;
}
else
{
if (param==1.0)
{
float2 l9_19=float2(0.0);
l9_19=param_8.Surface_UVCoord0;
float l9_20=0.0;
float2 l9_21=l9_19;
float l9_22=l9_21.y;
l9_20=l9_22;
float l9_23=0.0;
l9_23=l9_20;
float4 l9_24=float4(0.0);
float4 l9_25=(*sc_set2.UserUniforms).startColor;
l9_24=l9_25;
float4 l9_26=float4(0.0);
l9_26=l9_24;
float4 l9_27=float4(0.0);
float4 l9_28=(*sc_set2.UserUniforms).endColor;
l9_27=l9_28;
float4 l9_29=float4(0.0);
l9_29=l9_27;
float4 l9_30=float4(0.0);
l9_30=mix(l9_26,l9_29,float4(l9_23));
float l9_31=0.0;
float l9_32=(*sc_set2.UserUniforms).maxAlpha;
l9_31=l9_32;
float l9_33=0.0;
l9_33=fast::clamp(l9_31,0.0,1.0);
float4 l9_34=float4(0.0);
l9_34=float4(l9_30.xyz.x,l9_30.xyz.y,l9_30.xyz.z,l9_34.w);
l9_34.w=l9_33;
float4 l9_35=float4(0.0);
l9_35=float4(l9_30.xyz.x,l9_30.xyz.y,l9_30.xyz.z,l9_35.w);
l9_35.w=(*sc_set2.UserUniforms).Port_Value2_N067;
float4 l9_36=float4(0.0);
float l9_37=l9_23;
float4 l9_38=l9_34;
float l9_39=(*sc_set2.UserUniforms).Port_Position1_N073;
float4 l9_40=l9_35;
float l9_41=(*sc_set2.UserUniforms).Port_Position2_N073;
float4 l9_42=l9_35;
float4 l9_43=l9_34;
l9_37=fast::clamp(l9_37,0.0,1.0);
float4 l9_44;
if (l9_37<l9_39)
{
l9_44=mix(l9_38,l9_40,float4(fast::clamp(l9_37/l9_39,0.0,1.0)));
}
else
{
if (l9_37<l9_41)
{
l9_44=mix(l9_40,l9_42,float4(fast::clamp((l9_37-l9_39)/(l9_41-l9_39),0.0,1.0)));
}
else
{
l9_44=mix(l9_42,l9_43,float4(fast::clamp((l9_37-l9_41)/(1.0-l9_41),0.0,1.0)));
}
}
bool l9_45=(*sc_set2.UserUniforms).PreviewEnabled==1;
bool l9_46;
if (l9_45)
{
l9_46=!PreviewInfo.Saved;
}
else
{
l9_46=l9_45;
}
bool l9_47;
if (l9_46)
{
l9_47=73==(*sc_set2.UserUniforms).PreviewNodeID;
}
else
{
l9_47=l9_46;
}
if (l9_47)
{
PreviewInfo.Saved=true;
PreviewInfo.Color=l9_44;
PreviewInfo.Color.w=1.0;
}
l9_36=l9_44;
param_2=l9_36;
param_7=param_2;
}
else
{
if (param==2.0)
{
float2 l9_48=float2(0.0);
l9_48=param_8.Surface_UVCoord0;
float l9_49=0.0;
float2 l9_50=l9_48;
float l9_51=l9_50.y;
l9_49=l9_51;
float l9_52=0.0;
l9_52=l9_49;
float4 l9_53=float4(0.0);
float4 l9_54=(*sc_set2.UserUniforms).startColor;
l9_53=l9_54;
float4 l9_55=float4(0.0);
l9_55=l9_53;
float4 l9_56=float4(0.0);
float4 l9_57=(*sc_set2.UserUniforms).endColor;
l9_56=l9_57;
float4 l9_58=float4(0.0);
l9_58=l9_56;
float4 l9_59=float4(0.0);
l9_59=mix(l9_55,l9_58,float4(l9_52));
float l9_60=0.0;
float l9_61=(*sc_set2.UserUniforms).maxAlpha;
l9_60=l9_61;
float l9_62=0.0;
l9_62=fast::clamp(l9_60,0.0,1.0);
float4 l9_63=float4(0.0);
l9_63=float4(l9_59.xyz.x,l9_59.xyz.y,l9_59.xyz.z,l9_63.w);
l9_63.w=l9_62;
float4 l9_64=float4(0.0);
l9_64=float4(l9_59.xyz.x,l9_59.xyz.y,l9_59.xyz.z,l9_64.w);
l9_64.w=(*sc_set2.UserUniforms).Port_Value2_N067;
float4 l9_65=float4(0.0);
float l9_66=l9_52;
float4 l9_67=l9_63;
float l9_68=(*sc_set2.UserUniforms).Port_Position1_N070;
float4 l9_69=l9_64;
float4 l9_70=l9_64;
l9_66=fast::clamp(l9_66,0.0,1.0);
float4 l9_71;
if (l9_66<l9_68)
{
l9_71=mix(l9_67,l9_69,float4(fast::clamp(l9_66/l9_68,0.0,1.0)));
}
else
{
l9_71=mix(l9_69,l9_70,float4(fast::clamp((l9_66-l9_68)/(1.0-l9_68),0.0,1.0)));
}
bool l9_72=(*sc_set2.UserUniforms).PreviewEnabled==1;
bool l9_73;
if (l9_72)
{
l9_73=!PreviewInfo.Saved;
}
else
{
l9_73=l9_72;
}
bool l9_74;
if (l9_73)
{
l9_74=70==(*sc_set2.UserUniforms).PreviewNodeID;
}
else
{
l9_74=l9_73;
}
if (l9_74)
{
PreviewInfo.Saved=true;
PreviewInfo.Color=l9_71;
PreviewInfo.Color.w=1.0;
}
l9_65=l9_71;
param_3=l9_65;
param_7=param_3;
}
else
{
if (param==3.0)
{
float2 l9_75=float2(0.0);
l9_75=param_8.Surface_UVCoord0;
float l9_76=0.0;
float2 l9_77=l9_75;
float l9_78=l9_77.y;
l9_76=l9_78;
float l9_79=0.0;
l9_79=l9_76;
float4 l9_80=float4(0.0);
float4 l9_81=(*sc_set2.UserUniforms).startColor;
l9_80=l9_81;
float4 l9_82=float4(0.0);
l9_82=l9_80;
float4 l9_83=float4(0.0);
float4 l9_84=(*sc_set2.UserUniforms).endColor;
l9_83=l9_84;
float4 l9_85=float4(0.0);
l9_85=l9_83;
float4 l9_86=float4(0.0);
l9_86=mix(l9_82,l9_85,float4(l9_79));
float4 l9_87=float4(0.0);
l9_87=float4(l9_86.xyz.x,l9_86.xyz.y,l9_86.xyz.z,l9_87.w);
l9_87.w=(*sc_set2.UserUniforms).Port_Value2_N067;
float l9_88=0.0;
float l9_89=(*sc_set2.UserUniforms).maxAlpha;
l9_88=l9_89;
float l9_90=0.0;
l9_90=fast::clamp(l9_88,0.0,1.0);
float4 l9_91=float4(0.0);
l9_91=float4(l9_86.xyz.x,l9_86.xyz.y,l9_86.xyz.z,l9_91.w);
l9_91.w=l9_90;
float4 l9_92=float4(0.0);
float l9_93=l9_79;
float4 l9_94=l9_87;
float l9_95=(*sc_set2.UserUniforms).Port_Position1_N066;
float4 l9_96=l9_87;
float4 l9_97=l9_91;
l9_93=fast::clamp(l9_93,0.0,1.0);
float4 l9_98;
if (l9_93<l9_95)
{
l9_98=mix(l9_94,l9_96,float4(fast::clamp(l9_93/l9_95,0.0,1.0)));
}
else
{
l9_98=mix(l9_96,l9_97,float4(fast::clamp((l9_93-l9_95)/(1.0-l9_95),0.0,1.0)));
}
bool l9_99=(*sc_set2.UserUniforms).PreviewEnabled==1;
bool l9_100;
if (l9_99)
{
l9_100=!PreviewInfo.Saved;
}
else
{
l9_100=l9_99;
}
bool l9_101;
if (l9_100)
{
l9_101=66==(*sc_set2.UserUniforms).PreviewNodeID;
}
else
{
l9_101=l9_100;
}
if (l9_101)
{
PreviewInfo.Saved=true;
PreviewInfo.Color=l9_98;
PreviewInfo.Color.w=1.0;
}
l9_92=l9_98;
param_4=l9_92;
param_7=param_4;
}
else
{
if (param==4.0)
{
float2 l9_102=float2(0.0);
l9_102=param_8.Surface_UVCoord0;
float l9_103=0.0;
float2 l9_104=l9_102;
float l9_105=l9_104.y;
l9_103=l9_105;
float l9_106=0.0;
l9_106=l9_103;
float4 l9_107=float4(0.0);
float4 l9_108=(*sc_set2.UserUniforms).startColor;
l9_107=l9_108;
float4 l9_109=float4(0.0);
l9_109=l9_107;
float4 l9_110=float4(0.0);
float4 l9_111=(*sc_set2.UserUniforms).endColor;
l9_110=l9_111;
float4 l9_112=float4(0.0);
l9_112=l9_110;
float4 l9_113=float4(0.0);
l9_113=mix(l9_109,l9_112,float4(l9_106));
float l9_114=0.0;
float l9_115=(*sc_set2.UserUniforms).maxAlpha;
l9_114=l9_115;
float l9_116=0.0;
l9_116=fast::clamp(l9_114,0.0,1.0);
float4 l9_117=float4(0.0);
l9_117=float4(l9_113.xyz.x,l9_113.xyz.y,l9_113.xyz.z,l9_117.w);
l9_117.w=l9_116;
float4 l9_118=float4(0.0);
float l9_119=l9_106;
float4 l9_120=(*sc_set2.UserUniforms).Port_Value0_N077;
float l9_121=(*sc_set2.UserUniforms).Port_Position1_N077;
float4 l9_122=l9_117;
float4 l9_123=(*sc_set2.UserUniforms).Port_Value2_N077;
l9_119=fast::clamp(l9_119,0.0,1.0);
float4 l9_124;
if (l9_119<l9_121)
{
l9_124=mix(l9_120,l9_122,float4(fast::clamp(l9_119/l9_121,0.0,1.0)));
}
else
{
l9_124=mix(l9_122,l9_123,float4(fast::clamp((l9_119-l9_121)/(1.0-l9_121),0.0,1.0)));
}
bool l9_125=(*sc_set2.UserUniforms).PreviewEnabled==1;
bool l9_126;
if (l9_125)
{
l9_126=!PreviewInfo.Saved;
}
else
{
l9_126=l9_125;
}
bool l9_127;
if (l9_126)
{
l9_127=77==(*sc_set2.UserUniforms).PreviewNodeID;
}
else
{
l9_127=l9_126;
}
if (l9_127)
{
PreviewInfo.Saved=true;
PreviewInfo.Color=l9_124;
PreviewInfo.Color.w=1.0;
}
l9_118=l9_124;
param_5=l9_118;
param_7=param_5;
}
else
{
float2 l9_128=float2(0.0);
l9_128=param_8.Surface_UVCoord0;
float l9_129=0.0;
float2 l9_130=l9_128;
float l9_131=l9_130.y;
l9_129=l9_131;
float l9_132=0.0;
l9_132=l9_129;
float4 l9_133=float4(0.0);
float4 l9_134=(*sc_set2.UserUniforms).startColor;
l9_133=l9_134;
float4 l9_135=float4(0.0);
l9_135=l9_133;
float4 l9_136=float4(0.0);
float4 l9_137=(*sc_set2.UserUniforms).endColor;
l9_136=l9_137;
float4 l9_138=float4(0.0);
l9_138=l9_136;
float4 l9_139=float4(0.0);
l9_139=mix(l9_135,l9_138,float4(l9_132));
float l9_140=0.0;
float l9_141=(*sc_set2.UserUniforms).maxAlpha;
l9_140=l9_141;
float l9_142=0.0;
l9_142=fast::clamp(l9_140,0.0,1.0);
float4 l9_143=float4(0.0);
l9_143=float4(l9_139.xyz.x,l9_139.xyz.y,l9_139.xyz.z,l9_143.w);
l9_143.w=l9_142;
float4 l9_144=float4(0.0);
l9_144=float4(l9_139.xyz.x,l9_139.xyz.y,l9_139.xyz.z,l9_144.w);
l9_144.w=(*sc_set2.UserUniforms).Port_Value2_N067;
float4 l9_145=float4(0.0);
float l9_146=l9_132;
float4 l9_147=l9_143;
float l9_148=(*sc_set2.UserUniforms).Port_Position1_N070;
float4 l9_149=l9_144;
float4 l9_150=l9_144;
l9_146=fast::clamp(l9_146,0.0,1.0);
float4 l9_151;
if (l9_146<l9_148)
{
l9_151=mix(l9_147,l9_149,float4(fast::clamp(l9_146/l9_148,0.0,1.0)));
}
else
{
l9_151=mix(l9_149,l9_150,float4(fast::clamp((l9_146-l9_148)/(1.0-l9_148),0.0,1.0)));
}
bool l9_152=(*sc_set2.UserUniforms).PreviewEnabled==1;
bool l9_153;
if (l9_152)
{
l9_153=!PreviewInfo.Saved;
}
else
{
l9_153=l9_152;
}
bool l9_154;
if (l9_153)
{
l9_154=70==(*sc_set2.UserUniforms).PreviewNodeID;
}
else
{
l9_154=l9_153;
}
if (l9_154)
{
PreviewInfo.Saved=true;
PreviewInfo.Color=l9_151;
PreviewInfo.Color.w=1.0;
}
l9_145=l9_151;
param_6=l9_145;
param_7=param_6;
}
}
}
}
}
Result_N37=param_7;
float4 Export_N31=float4(0.0);
Export_N31=Result_N37;
FinalColor=Export_N31;
float param_9=FinalColor.w;
if (sc_BlendMode_tmp==8)
{
if (param_9<(*sc_set2.UserUniforms).alphaTestThreshold)
{
discard_fragment();
}
}
if ((int(ENABLE_STIPPLE_PATTERN_TEST_tmp)!=0))
{
float4 l9_155=gl_FragCoord;
float2 l9_156=floor(mod(l9_155.xy,float2(4.0)));
float l9_157=(mod(dot(l9_156,float2(4.0,1.0))*9.0,16.0)+1.0)/17.0;
if (param_9<l9_157)
{
discard_fragment();
}
}
float4 param_10=FinalColor;
if ((int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
float4 l9_158=param_10;
float4 l9_159=l9_158;
float l9_160=1.0;
if ((((sc_BlendMode_tmp==0)||(sc_BlendMode_tmp==5))||(sc_BlendMode_tmp==14))||(sc_BlendMode_tmp==16))
{
l9_160=l9_159.w;
}
else
{
if (sc_BlendMode_tmp==4)
{
l9_160=fast::clamp(l9_159.w*2.0,0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==8)
{
l9_160=1.0;
}
else
{
if (sc_BlendMode_tmp==1)
{
l9_160=(1.0-dot(l9_159.xyz,float3(0.33333001)))*l9_159.w;
}
else
{
if (sc_BlendMode_tmp==10)
{
l9_160=(1.0-fast::clamp(dot(l9_159.xyz,float3(1.0)),0.0,1.0))*l9_159.w;
}
else
{
if (sc_BlendMode_tmp==9)
{
l9_160=fast::clamp(dot(l9_159.xyz,float3(1.0)),0.0,1.0)*l9_159.w;
}
else
{
if (sc_BlendMode_tmp==2)
{
l9_160=fast::clamp(dot(l9_159.xyz,float3(1.0)),0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==7)
{
l9_160=fast::clamp(dot(l9_159.xyz,float3(1.0)),0.0,1.0)*l9_159.w;
}
else
{
if (sc_BlendMode_tmp==3)
{
l9_160=dot(l9_159.xyz,float3(0.33333001))*l9_159.w;
}
else
{
if (sc_BlendMode_tmp==11)
{
l9_160=1.0-fast::clamp(dot(l9_159.xyz,float3(1.0)),0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==12)
{
l9_160=fast::clamp(dot(l9_159.xyz,float3(1.0)),0.0,1.0);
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
float l9_161=l9_160;
float l9_162=l9_161;
float l9_163=(*sc_set2.sc_DrawCallUBO).sc_ShadowDensity*l9_162;
float3 l9_164=mix((*sc_set2.sc_DrawCallUBO).sc_ShadowColor.xyz,(*sc_set2.sc_DrawCallUBO).sc_ShadowColor.xyz*l9_158.xyz,float3((*sc_set2.sc_DrawCallUBO).sc_ShadowColor.w));
float4 l9_165=float4(l9_164.x,l9_164.y,l9_164.z,l9_163);
param_10=l9_165;
}
else
{
if ((int(sc_RenderAlphaToColor_tmp)!=0))
{
param_10=float4(param_10.w);
}
else
{
if ((int(sc_BlendMode_Custom_tmp)!=0))
{
float4 l9_166=param_10;
float4 l9_167=float4(0.0);
float4 l9_168=float4(0.0);
if ((int(sc_FramebufferFetch_tmp)!=0))
{
float4 l9_169=out.sc_FragData0;
l9_168=l9_169;
}
else
{
float4 l9_170=gl_FragCoord;
float2 l9_171=l9_170.xy*(*sc_set1.sc_CameraUBO).sc_CurrentRenderTargetDims.zw;
float2 l9_172=l9_171;
float2 l9_173=float2(0.0);
if (sc_StereoRenderingMode_tmp==1)
{
int l9_174=1;
int l9_175=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_175=0;
}
else
{
l9_175=in.varStereoViewID;
}
int l9_176=l9_175;
int l9_177=l9_176;
float3 l9_178=float3(l9_172,0.0);
int l9_179=l9_174;
int l9_180=l9_177;
if (l9_179==1)
{
l9_178.y=((2.0*l9_178.y)+float(l9_180))-1.0;
}
float2 l9_181=l9_178.xy;
l9_173=l9_181;
}
else
{
l9_173=l9_172;
}
float2 l9_182=l9_173;
float2 l9_183=l9_182;
float2 l9_184=l9_183;
float2 l9_185=l9_184;
float l9_186=0.0;
int l9_187;
if ((int(sc_ScreenTextureHasSwappedViews_tmp)!=0))
{
int l9_188=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_188=0;
}
else
{
l9_188=in.varStereoViewID;
}
int l9_189=l9_188;
l9_187=1-l9_189;
}
else
{
int l9_190=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_190=0;
}
else
{
l9_190=in.varStereoViewID;
}
int l9_191=l9_190;
l9_187=l9_191;
}
int l9_192=l9_187;
float2 l9_193=l9_185;
int l9_194=sc_ScreenTextureLayout_tmp;
int l9_195=l9_192;
float l9_196=l9_186;
float2 l9_197=l9_193;
int l9_198=l9_194;
int l9_199=l9_195;
float3 l9_200=float3(0.0);
if (l9_198==0)
{
l9_200=float3(l9_197,0.0);
}
else
{
if (l9_198==1)
{
l9_200=float3(l9_197.x,(l9_197.y*0.5)+(0.5-(float(l9_199)*0.5)),0.0);
}
else
{
l9_200=float3(l9_197,float(l9_199));
}
}
float3 l9_201=l9_200;
float3 l9_202=l9_201;
float4 l9_203=sc_set0.sc_ScreenTexture.sample(sc_set0.sc_ScreenTextureSmpSC,l9_202.xy,bias(l9_196));
float4 l9_204=l9_203;
float4 l9_205=l9_204;
l9_168=l9_205;
}
float4 l9_206=l9_168;
float3 l9_207=l9_206.xyz;
float3 l9_208=l9_207;
float3 l9_209=l9_166.xyz;
float3 l9_210=definedBlend(l9_208,l9_209,in.varStereoViewID,(*sc_set2.UserUniforms),sc_set0.intensityTexture,sc_set0.intensityTextureSmpSC);
l9_167=float4(l9_210.x,l9_210.y,l9_210.z,l9_167.w);
float3 l9_211=mix(l9_207,l9_167.xyz,float3(l9_166.w));
l9_167=float4(l9_211.x,l9_211.y,l9_211.z,l9_167.w);
l9_167.w=1.0;
float4 l9_212=l9_167;
param_10=l9_212;
}
else
{
if ((int(sc_Voxelization_tmp)!=0))
{
float4 l9_213=float4(in.varScreenPos.xyz,1.0);
param_10=l9_213;
}
else
{
if ((int(sc_OutputBounds_tmp)!=0))
{
float4 l9_214=gl_FragCoord;
float l9_215=fast::clamp(abs(l9_214.z),0.0,1.0);
float4 l9_216=float4(l9_215,1.0-l9_215,1.0,1.0);
param_10=l9_216;
}
else
{
float4 l9_217=param_10;
float4 l9_218=float4(0.0);
if (sc_BlendMode_tmp==10)
{
l9_218=float4(mix(float3(1.0),l9_217.xyz,float3(l9_217.w)),l9_217.w);
}
else
{
if ((sc_BlendMode_tmp==3)||(sc_BlendMode_tmp==16))
{
float l9_219=l9_217.w;
if (sc_BlendMode_tmp==16)
{
l9_219=fast::clamp(l9_219,0.0,1.0);
}
l9_218=float4(l9_217.xyz*l9_219,l9_219);
}
else
{
l9_218=l9_217;
}
}
float4 l9_220=l9_218;
param_10=l9_220;
}
}
}
}
}
float4 l9_221=param_10;
FinalColor=l9_221;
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
float4 l9_222=float4(0.0);
float4 Cost=l9_222;
if (Cost.w>0.0)
{
FinalColor=Cost;
}
FinalColor=fast::max(FinalColor,float4(0.0));
float4 param_11=FinalColor;
FinalColor=sc_OutputMotionVectorIfNeeded(param_11,in.varPosAndMotion,in.varNormalAndMotion);
float4 param_12=FinalColor;
float4 l9_223=param_12;
float4 l9_224=l9_223;
l9_223=sc_ApplyShadingRateSimulation(l9_224,gl_FragCoord);
if (sc_ShaderCacheConstant_tmp!=0)
{
l9_223.x+=((*sc_set1.sc_CameraUBO).sc_UniformConstants.x*float(sc_ShaderCacheConstant_tmp));
}
out.sc_FragData0=l9_223;
return out;
}
} // FRAGMENT SHADER
