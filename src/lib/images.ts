import * as ImageManipulator from 'expo-image-manipulator';
import type { ImagePickerAsset } from 'expo-image-picker';
export async function compressGarmentImage(image: ImagePickerAsset): Promise<string> { const actions: ImageManipulator.Action[]=[];if(Math.max(image.width,image.height)>1080)actions.push({resize:image.width>=image.height?{width:1080}:{height:1080}}); const result=await ImageManipulator.manipulateAsync(image.uri,actions,{compress:0.76,format:ImageManipulator.SaveFormat.WEBP});return result.uri;}
