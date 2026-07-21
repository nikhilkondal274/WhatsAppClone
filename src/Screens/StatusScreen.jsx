import { View, Text, Image, TouchableOpacity } from 'react-native'
import AddNew from '../assets/AddNew.svg'



const StatusScreen = () => {
  return (
    <View style={Styles.container}>

      <View>
      <Image source={require('../assets/StatusImage.png')} />
      <TouchableOpacity style={Styles.addBtn}>
        <AddNew width={24} height={24}/>
      </TouchableOpacity>
      </View>
      
    </View>
  )
}

export default StatusScreen

const Styles = {

  container:{
    padding:20,
  },

  addBtn:{
    backgroundColor:'#00A884',
    width:26,
    height:26,
    justifyContent:'center',
    alignItems:'center',
    borderRadius:15,
    borderWidth:2,
    borderColor:'#fff',
    position:'absolute',
    left: 32,
    top:32,
  }

}